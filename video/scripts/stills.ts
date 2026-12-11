// Quadros soltos para revisar o visual sem renderizar o vídeo todo.
//   bun scripts/stills.ts 120 900 2400      (quadros)  → out/stills/
//   bun scripts/stills.ts --cues            (um quadro logo depois de cada cena começar)
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import { segFrom } from "../src/timing";

const out = join(import.meta.dir, "../out/stills");
mkdirSync(out, { recursive: true });
const args = process.argv.slice(2);
const frames = args.includes("--cues")
  ? ["hook", "problem", "intro", "inbound", "upsell", "hood", "recovery", "won", "process", "cta"].map((id) => segFrom(id) + 150)
  : args.map(Number);

const serveUrl = await bundle({ entryPoint: join(import.meta.dir, "../src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "VSL" });
for (const frame of frames) {
  const file = join(out, `f${String(frame).padStart(5, "0")}.png`);
  await renderStill({ serveUrl, composition, frame, output: file, scale: 0.5 });
  console.log(file);
}
