import type { NicheSlug } from "../content/types";

/**
 * Textos do conceito "Madrugada": a hora em que cada página abre e a cena
 * daquela hora. São cenas ilustrativas, não dados: nada aqui é estatística,
 * resultado ou cliente real.
 */

export type HeroSky = "dusk" | "evening" | "midnight" | "small";

export interface Scene {
  /** Hora mostrada no relógio do hero, "HH:MM". */
  time: string;
  /** Uma frase que situa a cena. */
  line: string;
  /** Céu do hero naquela hora. */
  sky: HeroSky;
  /** Posição inicial na escala de céus noturnos (ver src/design/sky.ts). */
  start: number;
}

export const scenes: Record<"home" | NicheSlug, Scene> = {
  home: {
    time: "22:41",
    line: "Sua equipe já saiu. O cliente ainda está escrevendo.",
    sky: "evening",
    start: 1,
  },
  clinicas: {
    time: "19:12",
    line: "A recepção já fechou. A paciente escreveu agora.",
    sky: "dusk",
    start: 0,
  },
  ecommerce: {
    time: "02:13",
    line: "Carrinho cheio, dúvida sobre o frete, ninguém acordado.",
    sky: "small",
    start: 4,
  },
  agencias: {
    time: "21:30",
    line: "Sábado à noite. O lead da campanha acabou de chegar.",
    sky: "evening",
    start: 1,
  },
  "produtos-digitais": {
    time: "23:58",
    line: "Último dia de carrinho aberto. A fila de dúvidas só cresce.",
    sky: "midnight",
    start: 2,
  },
};

/** Faixa do amanhecer, antes do formulário. */
export const dawn = {
  time: "06:00",
  line: "Amanheceu. As conversas da noite já estão no sistema.",
};

/** Relógio da página 404. */
export const notFoundTime = "04:04";

export const labels = {
  skip: "Pular para o conteúdo",
  menu: "Menu",
  whatsappFloat: "Chamar no WhatsApp",
  footerNav: "Navegação",
  footerContact: "Contato",
  blogArchive: "Artigos da época em que a Southlike atendia imobiliárias.",
  blogBy: "Por",
};
