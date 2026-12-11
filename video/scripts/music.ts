/**
 * Trilha e efeitos sonoros sintetizados aqui mesmo, nota por nota: nada de
 * biblioteca de áudio de terceiros, então não há licença a respeitar.
 *
 *   bun scripts/music.ts   (depois de gerar a narração: a trilha segue as cenas)
 *
 * Saída: public/audio/music.wav e public/audio/sfx-*.wav
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { writeWav } from "./lib/wav";
import { FPS, segFrom, TOTAL_FRAMES } from "../src/timing";

const SR = 44100;
const OUT = join(import.meta.dir, "../public/audio");
mkdirSync(OUT, { recursive: true });

const sec = (id: string) => segFrom(id) / FPS;
const total = TOTAL_FRAMES / FPS;

// ---------------------------------------------------------------- helpers
const midi = (n: number) => 440 * Math.pow(2, (n - 69) / 12);
let seed = 7;
const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;

function stereo(seconds: number) {
  const n = Math.ceil(seconds * SR);
  return { L: new Float32Array(n), R: new Float32Array(n), n };
}

function interleave(L: Float32Array, R: Float32Array) {
  const out = new Float32Array(L.length * 2);
  for (let i = 0; i < L.length; i++) {
    out[i * 2] = L[i];
    out[i * 2 + 1] = R[i];
  }
  return out;
}

function save(name: string, L: Float32Array, R: Float32Array, peak = 0.9) {
  let max = 0;
  for (let i = 0; i < L.length; i++) max = Math.max(max, Math.abs(L[i]), Math.abs(R[i]));
  const k = max ? peak / max : 1;
  const data = interleave(L.map((v) => v * k), R.map((v) => v * k));
  writeFileSync(join(OUT, name), writeWav({ sampleRate: SR, channels: 2, data }));
  console.log(name, (L.length / SR).toFixed(1) + "s");
}

// ------------------------------------------------------------------ trilha
// Ré maior, calma e com pulso: Dmaj7 – Bm7 – Gmaj7 – A6, dois compassos cada.
const BPM = 96;
const beat = 60 / BPM;
const bar = beat * 4;
const chords = [
  [50, 54, 57, 61], // Dmaj7
  [47, 50, 54, 57], // Bm7
  [43, 47, 50, 54], // Gmaj7
  [45, 49, 52, 54], // A6
];

// Intensidade por camada ao longo do vídeo (0..1), seguindo as cenas.
const tDemo = sec("inbound");
const tIntro = sec("intro");
const tProblem = sec("problem");
const tProcess = sec("process");
const env = (t: number, points: [number, number][]) => {
  if (t <= points[0][0]) return points[0][1];
  for (let i = 1; i < points.length; i++) {
    const [t1, v1] = points[i];
    const [t0, v0] = points[i - 1];
    if (t <= t1) return v0 + ((v1 - v0) * (t - t0)) / (t1 - t0);
  }
  return points[points.length - 1][1];
};
const layer = {
  pad: (t: number) => env(t, [[0, 0], [1.5, 0.8], [total - 4, 0.8], [total, 0]]),
  bass: (t: number) => env(t, [[tProblem - 0.5, 0], [tProblem + 1, 0.8], [total - 3, 0.8], [total, 0]]),
  pluck: (t: number) => env(t, [[tIntro - 0.5, 0], [tIntro + 1, 0.7], [tDemo, 0.8], [total - 3, 0.7], [total, 0]]),
  drums: (t: number) => env(t, [[tDemo - 0.5, 0], [tDemo + 1, 0.7], [tProcess, 0.7], [tProcess + 1, 0.5], [total - 3, 0.5], [total, 0]]),
};

const { L, R, n } = stereo(total);

// Pad: senoides levemente desafinadas, com filtro passa-baixa simples.
{
  let lpL = 0;
  let lpR = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const chord = chords[Math.floor(t / (bar * 2)) % chords.length];
    const pos = (t % (bar * 2)) / (bar * 2);
    const xf = Math.min(1, pos * 12, (1 - pos) * 12); // cruza acordes suave
    let sL = 0;
    let sR = 0;
    for (const [k, note] of chord.entries()) {
      const f = midi(note + 12);
      for (const d of [-0.07, 0.07]) {
        const ph = 2 * Math.PI * f * (1 + d / 100) * t;
        const v = Math.sin(ph) + 0.3 * Math.sin(2 * ph) + 0.12 * Math.sin(3 * ph);
        if ((k + (d > 0 ? 1 : 0)) % 2) sL += v;
        else sR += v;
      }
    }
    const a = layer.pad(t) * 0.05 * (0.6 + 0.4 * xf) * (0.85 + 0.15 * Math.sin(t * 0.7));
    lpL += 0.08 * (sL * a - lpL);
    lpR += 0.08 * (sR * a - lpR);
    L[i] += lpL;
    R[i] += lpR;
  }
}

// Baixo e arpejo, nota a nota.
function note(start: number, freq: number, dur: number, gain: number, pan: number, kind: "pluck" | "bass") {
  const s0 = Math.floor(start * SR);
  const len = Math.floor(dur * SR);
  for (let j = 0; j < len && s0 + j < n; j++) {
    const t = j / SR;
    const ph = 2 * Math.PI * freq * t;
    const v =
      kind === "pluck"
        ? (Math.sin(ph) + 0.35 * Math.sin(2 * ph) * Math.exp(-t * 18)) * Math.exp(-t * 6) * Math.min(1, t * 400)
        : Math.sin(ph) * Math.min(1, t * 60) * Math.min(1, (dur - t) * 20);
    L[s0 + j] += v * gain * (1 - pan) ;
    R[s0 + j] += v * gain * (1 + pan);
  }
}

for (let b = 0; b * bar < total; b++) {
  const t0 = b * bar;
  const chord = chords[Math.floor(b / 2) % chords.length];
  // baixo: tônica nos tempos 1 e 3
  for (const k of [0, 2]) {
    const g = layer.bass(t0 + k * beat) * 0.16;
    if (g > 0) note(t0 + k * beat, midi(chord[0] - 12), beat * 1.6, g, 0, "bass");
  }
  // arpejo em colcheias, sobe e desce
  const pattern = [0, 1, 2, 3, 2, 1, 2, 3];
  pattern.forEach((idx, k) => {
    const t = t0 + (k * beat) / 2;
    const g = layer.pluck(t) * 0.06;
    if (g > 0) note(t, midi(chord[idx] + 24), 0.9, g, k % 2 ? 0.35 : -0.35, "pluck");
  });
}

// Bateria leve: bumbo macio nos tempos, chocalho nos contratempos.
for (let k = 0; k * beat < total; k++) {
  const t = k * beat;
  const g = layer.drums(t);
  if (g <= 0) continue;
  const s0 = Math.floor(t * SR);
  for (let j = 0; j < SR * 0.25 && s0 + j < n; j++) {
    const tt = j / SR;
    const v = Math.sin(2 * Math.PI * (48 + 90 * Math.exp(-tt * 30)) * tt) * Math.exp(-tt * 14) * 0.22 * g;
    L[s0 + j] += v;
    R[s0 + j] += v;
  }
  const h0 = Math.floor((t + beat / 2) * SR);
  let hp = 0;
  for (let j = 0; j < SR * 0.06 && h0 + j < n; j++) {
    const x = rand();
    hp = x - hp * 0.6;
    const v = hp * Math.exp(-(j / SR) * 70) * 0.035 * g;
    L[h0 + j] += v * 0.8;
    R[h0 + j] += v * 1.2;
  }
}

// Eco estéreo curto para dar espaço.
{
  const d = Math.floor(beat * 0.75 * SR);
  for (let i = d; i < n; i++) {
    L[i] += R[i - d] * 0.18;
    R[i] += L[i - d] * 0.18;
  }
}

save("music.wav", L, R, 0.8);

// ----------------------------------------------------------------- efeitos
function sfx(name: string, seconds: number, fn: (t: number) => number) {
  const { L, R, n } = stereo(seconds);
  for (let i = 0; i < n; i++) {
    const v = fn(i / SR);
    L[i] = v;
    R[i] = v;
  }
  save(name, L, R, 0.7);
}

// mensagem recebida: duas notas curtas, de baixo para cima
sfx("sfx-in.wav", 0.35, (t) => {
  const f = t < 0.07 ? 740 : 988;
  const tt = t < 0.07 ? t : t - 0.07;
  return Math.sin(2 * Math.PI * f * t) * Math.exp(-tt * 28) * Math.min(1, tt * 800);
});
// mensagem enviada: um "pop" suave
sfx("sfx-out.wav", 0.25, (t) => Math.sin(2 * Math.PI * (520 + 500 * Math.exp(-t * 40)) * t) * Math.exp(-t * 22) * Math.min(1, t * 900));
// registro no sistema: clique curto
sfx("sfx-tick.wav", 0.12, (t) => Math.sin(2 * Math.PI * 1760 * t) * Math.exp(-t * 70) * Math.min(1, t * 2000));
// pagamento aprovado: acorde que sobe
sfx("sfx-ok.wav", 1.4, (t) =>
  [74, 78, 81, 86].reduce((s, m, k) => {
    const tt = t - k * 0.08;
    return tt < 0 ? s : s + Math.sin(2 * Math.PI * midi(m) * tt) * Math.exp(-tt * 3.2) * Math.min(1, tt * 600) * 0.5;
  }, 0),
);
// passagem de tempo: ruído filtrado que sobe e desce
{
  let lp = 0;
  sfx("sfx-whoosh.wav", 1.2, (t) => {
    const a = Math.sin(Math.PI * Math.min(1, t / 1.2)) ** 2;
    lp += (0.02 + 0.2 * a) * (rand() - lp);
    return lp * a * 1.2;
  });
}
