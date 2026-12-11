/**
 * Formato da copy (rodada 2: texto curto, escrito do zero).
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

/** Título curto + uma frase. */
export interface Item {
  title: string;
  text: string;
}

export interface FaqItem {
  q: string;
  /** rich */
  a: string;
}

export interface TimelinePhase {
  when: string;
  text: string;
}

export interface Package {
  name: string;
  text: string;
}

export interface ClosingCta {
  title: string;
  text: string;
}

export type NicheSlug = "clinicas" | "ecommerce" | "agencias" | "produtos-digitais";

export interface NicheCard {
  slug: NicheSlug;
  href: string;
  /** Nome do nicho: "Clínicas". */
  name: string;
  /** Nome da solução: "Recepção com IA". */
  title: string;
  text: string;
}

export interface HomeContent {
  seo: Seo;
  hero: { h1: string; sub: string };
  problem: { title: string; items: string[] };
  niches: { title: string; cards: NicheCard[] };
  how: { title: string; steps: Item[] };
  why: { title: string; items: Item[] };
  integrations: { title: string; tools: string[]; note: string };
  terms: { title: string; items: Item[] };
  faq: FaqItem[];
  cta: ClosingCta;
}

export interface NicheContent {
  slug: NicheSlug;
  /** Nome curto do nicho, para navegação. */
  name: string;
  /** O serviço, por extenso (schema.org serviceType e /llms.txt). */
  service: string;
  /** Mensagem pré-preenchida do WhatsApp nesta página. */
  whatsappMessage: string;
  seo: Seo;
  hero: { h1: string; sub: string };
  pains: { title: string; items: string[] };
  does: { title: string; items: Item[] };
  /** Só em clínicas: dado de paciente e LGPD. */
  lgpd?: {
    title: string;
    items: string[];
    /** rich */
    note: string;
  };
  integrations: { tools: string[]; note: string };
  packages: [Package, Package];
  timeline: TimelinePhase[];
  faq: FaqItem[];
  cta: ClosingCta;
}
