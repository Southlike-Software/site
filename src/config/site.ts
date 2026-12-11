// Configuração única do site. Tudo que muda sem mexer em layout mora aqui.

export const SITE_NAME = "Southlike Software";
export const SITE_URL = "https://southlikesoftware.com";
export const EMAIL = "contato@southlikesoftware.com";
export const CNPJ = "54.321.835/0001-72";
export const LOCATION_LABEL = "Brasil (atendimento em todo o país)";
export const FOOTER_TAGLINE =
  "Automação com IA para clínicas, e-commerce, agências e produtos digitais.";

export const CAL_URL: string = import.meta.env.PUBLIC_CAL_URL || "https://cal.com/southlike";

export const FORM_ANCHOR = "#formulario";
export const PRIVACY_PATH = "/politica-de-privacidade";
export const THANKS_PATH = "/obrigado";
export const LEAD_ENDPOINT = "/api/lead";

export type CtaTarget = "cal" | "form" | "how";

/** Resolve o destino de um CTA para um href real. */
export function ctaHref(target: CtaTarget): string {
  switch (target) {
    case "cal":
      return CAL_URL;
    case "form":
      return FORM_ANCHOR;
    case "how":
      return "#como-funciona";
  }
}

/** Links externos (Cal.com) abrem em nova aba. */
export function isExternal(target: CtaTarget): boolean {
  return target === "cal";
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

/** Funil da demonstração em vídeo: assistir → responder → marcar → confirmado. */
export const FUNNEL = {
  vsl: "/demonstracao",
  form: "/demonstracao/diagnostico",
  booking: "/demonstracao/agendar",
  done: "/demonstracao/confirmado",
} as const;

/** O link da agenda no formato do embed do Cal.com ("usuario" ou "usuario/evento"). */
export const CAL_LINK = new URL(CAL_URL).pathname.replace(/^\/|\/$/g, "");
