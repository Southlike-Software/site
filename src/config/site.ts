// Configuração única do site. Tudo que muda sem mexer em layout mora aqui.

export const SITE_NAME = "Southlike Software";
export const SITE_URL = "https://southlikesoftware.com";
export const EMAIL = "contato@southlikesoftware.com";
export const CNPJ = "54.321.835/0001-72";
export const LOCATION_LABEL = "Brasil (atendimento em todo o país)";
export const FOOTER_TAGLINE =
  "Automação com IA para clínicas, e-commerce, agências e produtos digitais.";

export const CAL_URL: string = import.meta.env.PUBLIC_CAL_URL || "https://cal.com/southlike";

// TODO(Marcus): o site ainda não tem número de WhatsApp. Trocar pelo número real
// (formato internacional, só dígitos, ex.: 5551999999999) ou definir a env
// PUBLIC_WHATSAPP_NUMBER na Vercel. Enquanto for o placeholder abaixo, os botões
// de WhatsApp abrem um número inválido.
const WHATSAPP_PLACEHOLDER = "5500000000000";
export const WHATSAPP_NUMBER: string =
  import.meta.env.PUBLIC_WHATSAPP_NUMBER || WHATSAPP_PLACEHOLDER;
export const WHATSAPP_IS_PLACEHOLDER = WHATSAPP_NUMBER === WHATSAPP_PLACEHOLDER;

const WHATSAPP_DEFAULT_MESSAGE =
  "Olá! Vim pelo site da Southlike e quero entender como a automação com IA entra na minha operação.";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const FORM_ANCHOR = "#formulario";
export const PRIVACY_PATH = "/politica-de-privacidade";
export const THANKS_PATH = "/obrigado";
export const LEAD_ENDPOINT = "/api/lead";

export type CtaTarget = "cal" | "whatsapp" | "form" | "how";

/** Resolve o destino de um CTA para um href real. */
export function ctaHref(target: CtaTarget, whatsappMessage?: string): string {
  switch (target) {
    case "cal":
      return CAL_URL;
    case "whatsapp":
      return whatsappUrl(whatsappMessage);
    case "form":
      return FORM_ANCHOR;
    case "how":
      return "#como-funciona";
  }
}

/** Links externos (Cal.com, WhatsApp) abrem em nova aba. */
export function isExternal(target: CtaTarget): boolean {
  return target === "cal" || target === "whatsapp";
}

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_NICHES: NavLink[] = [
  { label: "Clínicas", href: "/clinicas" },
  { label: "E-commerce", href: "/ecommerce" },
  { label: "Agências", href: "/agencias" },
  { label: "Produtos digitais", href: "/produtos-digitais" },
];

export const NAV_PAGES: NavLink[] = [
  { label: "Serviços", href: "/servicos" },
  { label: "Sobre", href: "/sobre" },
  { label: "Blog", href: "/blog" },
];

/** Navegação principal. */
export const NAV_MAIN: NavLink[] = [{ label: "Início", href: "/" }, ...NAV_NICHES, ...NAV_PAGES];
export const NAV_CTA_LABEL = "Agendar conversa";
/** Versão curta, para o cabeçalho em telas estreitas. */
export const NAV_CTA_SHORT = "Agendar";

/** Navegação do rodapé. */
export const NAV_FOOTER: NavLink[] = [...NAV_MAIN, { label: "Contato", href: FORM_ANCHOR }];

export const FOOTER_LEGAL: NavLink[] = [{ label: "Política de Privacidade", href: PRIVACY_PATH }];

export function copyrightLine(year: number = new Date().getFullYear()): string {
  return `© ${year} ${SITE_NAME}. Todos os direitos reservados.`;
}
