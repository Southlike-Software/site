import { CAL_URL, FORM_ANCHOR, PRIVACY_PATH, whatsappUrl } from "../config/site";

const escapeHtml = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

interface RichOptions {
  /** Mensagem pré-preenchida para links com alvo "whatsapp". */
  whatsappMessage?: string;
  /** Classe aplicada aos <a> gerados. */
  linkClass?: string;
}

function resolve(target: string, opts: RichOptions): { href: string; external: boolean } {
  switch (target) {
    case "cal":
      return { href: CAL_URL, external: true };
    case "whatsapp":
      return { href: whatsappUrl(opts.whatsappMessage), external: true };
    case "privacidade":
      return { href: PRIVACY_PATH, external: false };
    case "formulario":
      return { href: FORM_ANCHOR, external: false };
    default:
      return { href: target, external: /^https?:\/\//.test(target) };
  }
}

/**
 * Converte a marcação mínima da copy (**negrito** e [texto](alvo)) em HTML seguro.
 * Uso: <p set:html={rich(texto)} />
 */
export function rich(text: string, opts: RichOptions = {}): string {
  const cls = opts.linkClass ? ` class="${escapeHtml(opts.linkClass)}"` : "";
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label: string, target: string) => {
      const { href, external } = resolve(target, opts);
      const rel = external ? ' target="_blank" rel="noopener"' : "";
      return `<a href="${escapeHtml(href)}"${cls}${rel}>${label}</a>`;
    });
}

/** Versão sem marcação, para meta tags e JSON-LD. */
export function plain(text: string): string {
  return text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\(([^)]+)\)/g, "$1");
}
