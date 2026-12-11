// Comportamento do formulário de lead (vanilla, sem framework).
// Sem JS o formulário ainda funciona: POST nativo → redirect para /obrigado.

type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

interface PostHogLike {
  capture?: (event: string, props?: Record<string, unknown>) => void;
}

const track = (event: string, props?: Record<string, unknown>) => {
  try {
    (window as unknown as { posthog?: PostHogLike }).posthog?.capture?.(event, props);
  } catch {
    /* analytics nunca pode quebrar o envio */
  }
};

/** sessionStorage: nome de quem acabou de enviar o formulário (usado em /demonstracao/agendar). */
export const LEAD_NAME_KEY = "lead-nome";

const digitsOf =(value: string) => value.replace(/\D/g, "");

/** Aceita DDD + número (10 ou 11 dígitos), com ou sem o 55 na frente. */
export function isValidPhone(value: string): boolean {
  let digits = digitsOf(value);
  if (digits.length >= 12 && digits.startsWith("55")) digits = digits.slice(2);
  return digits.length === 10 || digits.length === 11;
}

/** Máscara leve: (11) 99999-9999. Não mexe se a pessoa digitar com +55. */
function maskPhone(value: string): string {
  if (value.trim().startsWith("+")) return value;
  const d = digitsOf(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function setupForm(form: HTMLFormElement) {
  if (form.dataset.ready) return;
  form.dataset.ready = "true";
  // Validação própria (mensagens em pt-BR); sem JS vale a nativa do navegador.
  form.noValidate = true;

  const msg = {
    required: form.dataset.msgRequired ?? "Preencha este campo.",
    select: form.dataset.msgSelect ?? "Escolha uma opção.",
    phone: form.dataset.msgPhone ?? "Informe um telefone com DDD.",
    sending: form.dataset.msgSending ?? "Enviando…",
    failed: form.dataset.msgFailed ?? "Não foi possível enviar agora.",
  };

  const status = form.querySelector<HTMLElement>("[data-form-status]");
  const submit = form.querySelector<HTMLButtonElement>("[data-submit]");
  const submitLabel = form.querySelector<HTMLElement>("[data-submit-label]");
  const idleLabel = submitLabel?.textContent ?? "";

  const fields = () =>
    Array.from(form.querySelectorAll<Field>("input[name], select[name], textarea[name]")).filter(
      (el) => el.type !== "hidden" && el.name !== "website" && !el.disabled,
    );

  const errorEl = (name: string) =>
    form.querySelector<HTMLElement>(`[data-error-for="${name}"]`);

  const showError = (field: Field, message: string) => {
    field.setAttribute("aria-invalid", "true");
    const el = errorEl(field.name);
    if (el) {
      el.textContent = message;
      el.hidden = false;
    }
  };

  const clearError = (field: Field) => {
    field.removeAttribute("aria-invalid");
    const el = errorEl(field.name);
    if (el) {
      el.textContent = "";
      el.hidden = true;
    }
  };

  const validate = (field: Field): boolean => {
    const value = field.value.trim();
    if (field.required && !value) {
      showError(field, field instanceof HTMLSelectElement ? msg.select : msg.required);
      return false;
    }
    if (field.name === "phone" && value && !isValidPhone(value)) {
      showError(field, msg.phone);
      return false;
    }
    clearError(field);
    return true;
  };

  // "Outro (especificar)" abre o campo de texto.
  form.querySelectorAll<HTMLSelectElement>("select[data-other-option]").forEach((select) => {
    const wrap = form.querySelector<HTMLElement>(`[data-other-for="${select.name}"]`);
    const input = wrap?.querySelector<HTMLInputElement>("input");
    if (!wrap || !input) return;
    const sync = () => {
      const open = select.value === select.dataset.otherOption;
      wrap.hidden = !open;
      input.disabled = !open;
      input.required = open;
      if (!open) {
        input.value = "";
        clearError(input);
      }
    };
    select.addEventListener("change", sync);
    sync();
  });

  const phone = form.querySelector<HTMLInputElement>('input[name="phone"]');
  phone?.addEventListener("input", () => {
    const masked = maskPhone(phone.value);
    if (masked !== phone.value) phone.value = masked;
  });

  form.addEventListener("focusout", (event) => {
    const target = event.target as Field;
    if (target?.name && fields().includes(target) && target.value.trim()) validate(target);
  });
  form.addEventListener("input", (event) => {
    const target = event.target as Field;
    if (target?.getAttribute?.("aria-invalid") === "true") validate(target);
  });
  form.addEventListener("change", (event) => {
    const target = event.target as Field;
    if (target instanceof HTMLSelectElement) validate(target);
  });

  const setStatus = (message: string | null) => {
    if (!status) return;
    status.textContent = message ?? "";
    status.hidden = !message;
  };

  // Volta de um envio sem JS que falhou no servidor (?erro=1#formulario).
  if (new URLSearchParams(location.search).has("erro")) setStatus(msg.failed);

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus(null);

    const invalid = fields().filter((field) => !validate(field));
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    form.dataset.state = "sending";
    if (submit) submit.disabled = true;
    if (submitLabel) submitLabel.textContent = msg.sending;

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      const body = (await response.json().catch(() => null)) as {
        ok?: boolean;
        redirect?: string;
        fields?: Record<string, string>;
      } | null;

      if (response.ok && body?.ok) {
        track("lead_submitted", { source: "contact_form", form: form.dataset.formId });
        // A página seguinte do funil cumprimenta pelo nome e preenche a agenda.
        try {
          const name = (form.elements.namedItem("name") as HTMLInputElement | null)?.value.trim();
          if (name) sessionStorage.setItem(LEAD_NAME_KEY, name.slice(0, 80));
        } catch {
          /* sem armazenamento: a próxima página só não personaliza */
        }
        location.assign(body.redirect || form.dataset.thanks || "/obrigado");
        return;
      }

      if (response.status === 400 && body?.fields) {
        const names = Object.keys(body.fields);
        for (const name of names) {
          const field = form.elements.namedItem(name);
          if (field instanceof HTMLElement && "name" in field) {
            showError(field as Field, name === "phone" ? msg.phone : msg.required);
          }
        }
        const first = form.querySelector<HTMLElement>('[aria-invalid="true"]');
        first?.focus();
        if (!first) setStatus(msg.failed);
      } else {
        setStatus(msg.failed);
      }
    } catch {
      setStatus(msg.failed);
    }

    delete form.dataset.state;
    if (submit) submit.disabled = false;
    if (submitLabel) submitLabel.textContent = idleLabel;
  });
}

export function initLeadForms() {
  document.querySelectorAll<HTMLFormElement>("form[data-lead-form]").forEach(setupForm);
}
