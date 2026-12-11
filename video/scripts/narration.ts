/**
 * Gera a narração: um WAV por trecho do roteiro (src/data/narration.ts) em
 * public/narration/, e public/narration/manifest.json com a duração e o tempo
 * de cada palavra da legenda. O vídeo inteiro se ajusta a esses tempos.
 *
 *   bun scripts/narration.ts            # ElevenLabs se houver ELEVENLABS_API_KEY, senão Piper
 *   bun scripts/narration.ts --piper    # força a voz local (rascunho)
 *
 * ElevenLabs: ELEVENLABS_API_KEY (e opcionalmente ELEVENLABS_VOICE_ID,
 * ELEVENLABS_MODEL_ID) em video/.env, que o Bun carrega sozinho.
 * Piper: binário e voz em ~/.cache/southlike-vsl (ver README).
 *
 * Cada frase é sintetizada à parte: o começo de cada frase fica exato, e as
 * palavras dentro dela são distribuídas pelo tamanho. É o suficiente para a
 * legenda e para as animações que acompanham a fala.
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { narration } from "../src/data/narration";
import type { Manifest, ManifestWord } from "../src/data/manifest-types";
import { concat, durationOf, normalize, readWav, silence, trimSilence, writeWav } from "./lib/wav";
import { ffmpeg } from "./lib/ffmpeg";

const OUT = join(import.meta.dir, "../public/narration");
const TMP = join(import.meta.dir, "../.cache/tts");
const PIPER_DIR = join(homedir(), ".cache/southlike-vsl");
const SENTENCE_GAP = 0.32;

const key = process.env.ELEVENLABS_API_KEY;
const provider: Manifest["provider"] = process.argv.includes("--piper") || !key ? "piper" : "elevenlabs";
// Voz padrão: "Li de Sá" (biblioteca, brasileira, séria e confiante). Vozes da
// biblioteca e uso comercial exigem plano pago (Starter ou acima). Outra voz:
// ELEVENLABS_VOICE_ID. "Eric" (cjVigY5qzO86Huf0OWal) é uma voz pronta que fala
// pt-BR e funciona em qualquer plano.
const VOICE = process.env.ELEVENLABS_VOICE_ID || "wKWBnOlPYvl4CyUsQPoY";
const MODEL = process.env.ELEVENLABS_MODEL_ID || "eleven_multilingual_v2";

mkdirSync(OUT, { recursive: true });
mkdirSync(TMP, { recursive: true });

const sentences = (text: string) => text.split(/(?<=[.!?:])\s+(?=[A-ZÀ-Ú0-9])/).filter(Boolean);

async function synthPiper(text: string, file: string) {
  const run = Bun.spawnSync(
    [join(PIPER_DIR, "piper/piper"), "--model", join(PIPER_DIR, "pt_BR-faber-medium.onnx"), "--output_file", file, "--length_scale", "0.97", "--sentence_silence", "0"],
    { stdin: new TextEncoder().encode(text), stderr: "pipe" },
  );
  if (run.exitCode !== 0) throw new Error(run.stderr.toString());
}

async function synthEleven(text: string, file: string, previous: string, next: string) {
  const cache = file.replace(/\.wav$/, ".mp3");
  if (!existsSync(cache)) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key!, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({
        text,
        model_id: MODEL,
        language_code: MODEL.includes("multilingual_v2") ? undefined : "pt",
        previous_text: previous || undefined,
        next_text: next || undefined,
        voice_settings: { stability: 0.5, similarity_boost: 0.8, style: 0.15, use_speaker_boost: true, speed: 1.0 },
      }),
    });
    if (!res.ok) throw new Error(`ElevenLabs ${res.status}: ${await res.text()}`);
    writeFileSync(cache, new Uint8Array(await res.arrayBuffer()));
  }
  ffmpeg(["-y", "-i", cache, "-ac", "1", "-ar", "44100", "-c:a", "pcm_s16le", file]);
}

const manifest: Manifest = { provider, voice: provider === "piper" ? "piper pt_BR-faber-medium" : `elevenlabs ${VOICE} ${MODEL}`, segments: [] };
const all = narration.map((s) => sentences((provider === "piper" ? s.piper ?? s.say : s.say) ?? s.text));

for (const [n, segment] of narration.entries()) {
  const said = all[n];
  const shown = sentences(segment.text);
  if (said.length !== shown.length) {
    throw new Error(`"${segment.id}": legenda tem ${shown.length} frases e a fala tem ${said.length}. Precisam bater.`);
  }

  const parts: Float32Array[] = [];
  const words: ManifestWord[] = [];
  let rate = 0;
  let t = 0;

  for (const [k, sentence] of said.entries()) {
    // O cache muda com a voz, o modelo e o texto: trocar qualquer um gera de novo.
    const tag = Bun.hash(`${provider}|${VOICE}|${MODEL}|${sentence}`).toString(36);
    const file = join(TMP, `${provider}-${segment.id}-${k}-${tag}.wav`);
    const flat = all.flat();
    const index = all.slice(0, n).flat().length + k;
    if (provider === "piper") await synthPiper(sentence, file);
    else await synthEleven(sentence, file, flat.slice(Math.max(0, index - 2), index).join(" "), flat[index + 1] ?? "");

    const pcm = trimSilence(readWav(readFileSync(file)));
    rate = pcm.sampleRate;
    const dur = durationOf(pcm);

    // Palavras da legenda desta frase, distribuídas pelo número de letras.
    const tokens = shown[k].split(/\s+/);
    const weight = (w: string) => w.replace(/[^\p{L}\p{N}]/gu, "").length + 1.5;
    const total = tokens.reduce((s, w) => s + weight(w), 0);
    let at = t + 0.04;
    const usable = dur - 0.08;
    for (const token of tokens) {
      const span = (weight(token) / total) * usable;
      words.push({ text: token, start: +at.toFixed(3), end: +(at + span).toFixed(3), sentence: k });
      at += span;
    }

    parts.push(pcm.data);
    t += dur;
    if (k < said.length - 1) {
      parts.push(silence(SENTENCE_GAP, rate));
      t += SENTENCE_GAP;
    }
  }

  const data = normalize(concat(parts));
  const file = `${segment.id}.wav`;
  writeFileSync(join(OUT, file), writeWav({ sampleRate: rate, channels: 1, data }));
  manifest.segments.push({ id: segment.id, file: `narration/${file}`, duration: +(data.length / rate).toFixed(3), pauseAfter: segment.pauseAfter, words });
  console.log(`${segment.id}: ${(data.length / rate).toFixed(2)}s`);
}

writeFileSync(join(OUT, "manifest.json"), JSON.stringify(manifest, null, 1));
const total = manifest.segments.reduce((s, x) => s + x.duration + x.pauseAfter, 0);
console.log(`total da fala + pausas: ${total.toFixed(1)}s (${provider})`);
