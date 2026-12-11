import type { CtaTarget } from "../config/site";

/**
 * Formato da copy. Os textos são a fonte da verdade (vieram prontos, em pt-BR):
 * o design decide como mostrar, não o que dizer.
 *
 * Strings marcadas como "rich" aceitam **negrito** e links [texto](alvo), onde
 * alvo é uma URL ou um token: cal, whatsapp, privacidade, formulario.
 * Use `rich()` de src/lib/rich.ts com set:html para renderizar.
 */

export interface Seo {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
}

export interface Cta {
  label: string;
  /** Complemento curto do rótulo, ex.: "30 minutos". */
  note?: string;
  target: CtaTarget;
}

export interface Hero {
  eyebrow: string;
  h1: string;
  subhead: string;
  /** Ordem: primário, secundário, terciário. */
  ctas: [Cta, Cta, Cta];
  trust: string[];
}

/** Item com frase de abertura em destaque + texto. */
export interface LeadItem {
  lead: string;
  text: string;
}

export interface ProblemSection {
  title: string;
  paragraphs: string[];
  listIntro: string;
  items: LeadItem[];
  closing: string;
}

export interface Step {
  title: string;
  /** Complemento do título, ex.: "consulta gratuita de 30 minutos". */
  note?: string;
  text: string;
}

export interface TimelinePhase {
  when: string;
  title: string;
  text: string;
}

export interface IntegrationGroup {
  label: string;
  items: string[];
}

export interface OfferPackage {
  name: string;
  /** Texto exibido depois de "a partir de" e antes de "/mês". */
  price: string;
  text: string;
}

export interface ProofPlaceholder {
  tag: "[DEPOIMENTO]" | "[CASE]";
  text: string;
}

export interface FoundingPartner {
  title: string;
  intro: string;
  bullets: string[];
  closing: string;
  proofTitle: string;
  proof: ProofPlaceholder[];
}

export interface Guarantee {
  title: string;
  text: string;
}

export interface FaqItem {
  q: string;
  /** rich */
  a: string;
}

export interface FinalCta {
  title: string;
  text: string;
  calLabel: string;
  whatsappLabel: string;
  /** Frase que aponta para o formulário. */
  formLead: string;
  formPromise: string;
}

export interface HomeContent {
  seo: Seo;
  hero: Hero;
  problem: ProblemSection;
  solution: {
    title: string;
    text: string;
    nichesTitle: string;
    cards: { slug: string; niche: string; title: string; text: string; cta: string; href: string }[];
  };
  why: {
    label: string;
    title: string;
    items: { title: string; text: string }[];
  };
  how: {
    label: string;
    title: string;
    steps: Step[];
  };
  integrations: {
    title: string;
    disclaimer: string;
    groups: IntegrationGroup[];
    closing: string;
  };
  offer: {
    title: string;
    intro: string;
    /** rich */
    priceLine: string;
    includesTitle: string;
    includes: string[];
    closing: string;
  };
  founding: FoundingPartner;
  guarantees: { title: string; items: Guarantee[] };
  faq: FaqItem[];
  cta: FinalCta;
}

export type NicheSlug = "clinicas" | "ecommerce" | "agencias" | "produtos-digitais";

export interface NicheContent {
  slug: NicheSlug;
  /** Nome curto do nicho, para navegação e breadcrumbs. */
  name: string;
  /** Mensagem pré-preenchida do WhatsApp nesta página. */
  whatsappMessage: string;
  seo: Seo;
  hero: Hero;
  problem: ProblemSection;
  solution: {
    title: string;
    intro: string;
    listIntro: string;
    bullets: string[];
    closing: string[];
    /** Só em clínicas: bloco de LGPD e dado de paciente. */
    lgpd?: {
      title: string;
      intro: string[];
      listIntro: string;
      bullets: string[];
      /** rich */
      closing: string[];
    };
  };
  how: {
    title: string;
    steps: Step[];
    timelineTitle: string;
    timeline: TimelinePhase[];
    note?: string;
  };
  integrations: {
    title: string;
    disclaimer: string;
    items: string[];
    closing: string;
  };
  offer: {
    title: string;
    intro: string;
    packages: [OfferPackage, OfferPackage];
    note: string;
    included: string;
  };
  founding: FoundingPartner;
  faq: FaqItem[];
  cta: FinalCta;
  guarantees: Guarantee[];
}
