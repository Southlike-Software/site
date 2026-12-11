// Cores e fontes do site (src/styles/global.css): o palco é o tema escuro
// Meia-noite; a janela da demonstração usa o claro, Azul elétrico, como no site.
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

export const night = {
  pagina: "#0a1020",
  superficie: "#121a2e",
  painel: "#0e1526",
  tinta: "#e9eef8",
  chumbo: "#9ba8c0",
  linha: "#26324c",
  escuro: "#1b3276",
  sinal: "#6aa6ff",
  sinalTexto: "#84b4ff",
  sinalClaro: "#b3d0ff",
  marca: "#9cc2ff",
  sobreSinal: "#07122b",
};

export const day = {
  pagina: "#eef1f6",
  superficie: "#ffffff",
  painel: "#f5f7fa",
  tinta: "#121a2b",
  chumbo: "#566072",
  linha: "#d3d9e4",
  escuro: "#121a2b",
  sobreEscuro: "#ffffff",
  sobreEscuroSuave: "#c6cdda",
  sinal: "#2257f5",
  sinalTexto: "#1d4ed8",
  sinalNoEscuro: "#84a9ff",
  marca: "#2257f5",
  ok: "#1a7f4b",
};

export const sans = '"Mona Sans", sans-serif';
export const mono = '"Geist Mono", monospace';

export const fontsReady = Promise.all([
  loadFont({ family: "Mona Sans", url: staticFile("fonts/mona-sans-latin-wght-normal.woff2"), weight: "200 900" }),
  loadFont({ family: "Geist Mono", url: staticFile("fonts/geist-mono-latin-wght-normal.woff2"), weight: "100 900" }),
]);
