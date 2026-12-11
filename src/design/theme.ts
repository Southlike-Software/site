// Tema claro (Azul elétrico) e escuro (Meia-noite).
// As cores vivem em src/styles/global.css; aqui fica só o que o JavaScript precisa saber.

/** Chave no localStorage com a escolha do visitante ("light" ou "dark"). */
export const THEME_KEY = "tema";

/** Cor da página em cada tema, para a barra do navegador (meta theme-color). */
export const THEME_COLOR = { light: "#eef1f6", dark: "#0a1020" } as const;

export type Theme = keyof typeof THEME_COLOR;
