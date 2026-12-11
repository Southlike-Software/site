/**
 * Escreve ../src/assets/vsl/meta.json: duração, capítulos e transcrição do
 * vídeo, que a página /demonstracao usa. Roda sozinho ou no fim do render.
 */
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { narration } from "../src/data/narration";
import { FPS, manifest, segFrom, TOTAL_FRAMES } from "../src/timing";

const chapters = [
  { seg: "hook", title: "Onde a venda se perde" },
  { seg: "intro", title: "O agente e as integrações" },
  { seg: "inbound", title: "Atendimento e upsell com o roteiro do comercial" },
  { seg: "recovery", title: "Carrinho abandonado e recuperado" },
  { seg: "process", title: "Como a Southlike trabalha" },
];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export function writeMeta() {
  const seconds = TOTAL_FRAMES / FPS;
  const meta = {
    duration: +seconds.toFixed(2),
    label: clock(Math.round(seconds)),
    voice: manifest.voice,
    provider: manifest.provider,
    chapters: chapters.map((c) => {
      const start = c.seg === "hook" ? 0 : Math.max(0, segFrom(c.seg) / FPS - 0.3);
      return { start: +start.toFixed(1), label: clock(start), title: c.title };
    }),
    transcript: narration.map((s) => s.text),
  };
  const dir = join(import.meta.dir, "../../src/assets/vsl");
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "meta.json"), JSON.stringify(meta, null, 2) + "\n");
  return meta;
}

if (import.meta.main) console.log(writeMeta());
