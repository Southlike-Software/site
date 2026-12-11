/**
 * Renderiza o VSL e gera as versões para a web em ../public/vsl/:
 *   vsl-1080.mp4, vsl-720.mp4 (H.264 + AAC, faststart); o pôster e meta.json
 *   vão para ../src/assets/vsl/ (o Astro gera AVIF/WebP do pôster no build).
 *
 *   bun scripts/render.ts            # vídeo completo
 *   bun scripts/render.ts --poster   # só o pôster
 */
import { bundle } from "@remotion/bundler";
import { renderMedia, renderStill, selectComposition } from "@remotion/renderer";
import { mkdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { ffmpeg } from "./lib/ffmpeg";
import { cue } from "../src/timing";
import { writeMeta } from "./meta";

const root = join(import.meta.dir, "..");
const tmp = join(root, "out");
const site = join(root, "../public/vsl");
mkdirSync(tmp, { recursive: true });
mkdirSync(site, { recursive: true });

const serveUrl = await bundle({ entryPoint: join(root, "src/index.ts") });
const composition = await selectComposition({ serveUrl, id: "VSL" });
const posterComposition = await selectComposition({ serveUrl, id: "VSL", inputProps: { poster: true } });

// Pôster: a demonstração no meio, com a conversa e as integrações acesas.
const posterFrame = cue("hood", "acompanhamento", { offset: 0.8 });
const posterPng = join(tmp, "poster.png");
// Sem legenda: no pôster ela ficaria congelada no meio de uma frase.
await renderStill({ serveUrl, composition: posterComposition, frame: posterFrame, output: posterPng, inputProps: { poster: true } });
mkdirSync(join(root, "../src/assets/vsl"), { recursive: true });
ffmpeg(["-y", "-i", posterPng, "-q:v", "2", join(root, "../src/assets/vsl/poster.jpg")]);
console.log("pôster ok, quadro", posterFrame);

if (!process.argv.includes("--poster")) {
  const master = join(tmp, "vsl-master.mp4");
  let last = -1;
  await renderMedia({
    serveUrl,
    composition,
    codec: "h264",
    crf: 16,
    outputLocation: master,
    concurrency: 3,
    onProgress: ({ progress }) => {
      const pct = Math.floor(progress * 100);
      if (pct % 5 === 0 && pct !== last) {
        last = pct;
        console.log(`render ${pct}%`);
      }
    },
  });

  const web = (height: number, crf: number, out: string) =>
    ffmpeg([
      "-y",
      "-i",
      master,
      "-vf",
      `scale=-2:${height}:flags=lanczos`,
      "-c:v",
      "libx264",
      "-preset",
      "slow",
      "-crf",
      String(crf),
      "-profile:v",
      "high",
      "-pix_fmt",
      "yuv420p",
      "-tune",
      "animation",
      "-c:a",
      "aac",
      "-b:a",
      "128k",
      "-ac",
      "2",
      "-movflags",
      "+faststart",
      join(site, out),
    ]);
  web(1080, 25, "vsl-1080.mp4");
  web(720, 26, "vsl-720.mp4");

  const meta = writeMeta();
  for (const f of ["vsl-1080.mp4", "vsl-720.mp4"]) {
    console.log(f, (statSync(join(site, f)).size / 1e6).toFixed(2), "MB");
  }
  console.log(meta.label, meta.voice);
}
