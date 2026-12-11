// Linha do tempo do vídeo, derivada da narração gerada (manifest.json).
// Tudo que se move no vídeo marca o tempo por uma palavra da fala: troque a
// voz, regenere a narração e as animações acompanham.
import manifestJson from "../public/narration/manifest.json";
import type { Manifest, ManifestSegment } from "./data/manifest-types";

export const manifest = manifestJson as Manifest;
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

/** Respiro antes da primeira fala e depois da última. */
const LEAD = 0.5;
const TAIL = 0.4;

const startSec: Record<string, number> = {};
let t = LEAD;
for (const s of manifest.segments) {
  startSec[s.id] = t;
  t += s.duration + s.pauseAfter;
}
export const TOTAL_FRAMES = Math.ceil((t + TAIL) * FPS);

const seg = (id: string): ManifestSegment => {
  const s = manifest.segments.find((x) => x.id === id);
  if (!s) throw new Error(`trecho desconhecido: ${id}`);
  return s;
};

export const segFrom = (id: string) => Math.round(startSec[id] * FPS);
export const segEnd = (id: string) => Math.round((startSec[id] + seg(id).duration) * FPS);

const norm = (w: string) =>
  w
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9-]/g, "");

/**
 * Quadro (absoluto) em que a palavra `word` começa a ser dita no trecho `id`.
 * `nth` escolhe a ocorrência (0 = primeira); `offset` em segundos.
 */
export function cue(id: string, word: string, { nth = 0, offset = 0 }: { nth?: number; offset?: number } = {}): number {
  const s = seg(id);
  const target = norm(word);
  const hits = s.words.filter((w) => norm(w.text).startsWith(target));
  const hit = hits[nth];
  if (!hit) throw new Error(`"${word}" (#${nth}) não aparece no trecho ${id}`);
  return Math.round((startSec[id] + hit.start + offset) * FPS);
}

/** Todas as palavras com tempo absoluto, para a legenda. */
export const allWords = manifest.segments.flatMap((s) =>
  s.words.map((w) => ({ ...w, seg: s.id, start: startSec[s.id] + w.start, end: startSec[s.id] + w.end })),
);
