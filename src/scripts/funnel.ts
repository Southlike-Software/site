// Eventos do funil (PostHog). O stub do PostHog, no <head>, já aceita
// capture() antes de o SDK carregar: os eventos ficam na fila e saem quando
// ele chega. Analytics nunca pode quebrar a página.
//
// Eventos:
//   funnel_step_viewed   { step, step_number }           em cada página do funil
//   vsl_play             { resumed }                     primeiro play (e retomadas)
//   vsl_progress         { percent: 25 | 50 | 75 }
//   vsl_complete         {}
//   vsl_chapter_click    { chapter, start }
//   funnel_form_started  { form }                        primeiro campo tocado
//   lead_submitted       { form }                        (src/scripts/lead-form.ts)
//   booking_widget_opened / booking_widget_failed
//   booking_completed    { via: "embed" }
//   cta_click            { cta, location }               (Layout, via data-cta)

interface PostHogLike {
  capture?: (event: string, props?: Record<string, unknown>) => void;
  register?: (props: Record<string, unknown>) => void;
}

const ph = () => (window as unknown as { posthog?: PostHogLike }).posthog;

// O PostHog só ganha capture() quando o SDK é iniciado (na primeira interação
// ou ~4 s depois do load; ver components/analytics/posthog.astro). Eventos
// anteriores, como a etapa vista, esperam aqui e saem assim que ele existir.
const pending: [string, Record<string, unknown>][] = [];
let waiting = 0;

function flush(): boolean {
  const posthog = ph();
  if (typeof posthog?.capture !== "function") return false;
  for (const [event, props] of pending.splice(0)) {
    try {
      posthog.capture(event, props);
    } catch {
      /* nada */
    }
  }
  return true;
}

export function track(event: string, props: Record<string, unknown> = {}) {
  pending.push([event, { funnel: "vsl", ...props }]);
  if (flush() || waiting) return;
  waiting = window.setInterval(() => {
    if (flush()) {
      window.clearInterval(waiting);
      waiting = 0;
    }
  }, 500);
}

const STEP_NUMBER: Record<string, number> = { assistir: 1, responder: 2, marcar: 3, confirmado: 4 };

/** Marca a etapa vista. Chamado uma vez por página. */
export function stepViewed(step: string) {
  track("funnel_step_viewed", { step, step_number: STEP_NUMBER[step] ?? 0 });
}

/** Primeiro campo tocado no formulário do funil. */
export function watchFormStart(form: HTMLFormElement | null) {
  if (!form) return;
  form.addEventListener("focusin", () => track("funnel_form_started", { form: form.dataset.formId }), { once: true });
}
