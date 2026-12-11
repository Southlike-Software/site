// WAV PCM 16-bit, o mínimo para ler, juntar e gravar áudio sem dependência.

export interface Pcm {
  sampleRate: number;
  channels: number;
  /** Amostras intercaladas, -1..1. */
  data: Float32Array;
}

export function readWav(bytes: Uint8Array): Pcm {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let offset = 12;
  let sampleRate = 0;
  let channels = 1;
  let bits = 16;
  while (offset < bytes.length - 8) {
    const id = String.fromCharCode(...bytes.subarray(offset, offset + 4));
    const size = view.getUint32(offset + 4, true);
    if (id === "fmt ") {
      channels = view.getUint16(offset + 10, true);
      sampleRate = view.getUint32(offset + 12, true);
      bits = view.getUint16(offset + 22, true);
    } else if (id === "data") {
      if (bits !== 16) throw new Error(`WAV de ${bits} bits não suportado`);
      const end = Math.min(offset + 8 + size, bytes.length);
      const count = Math.floor((end - offset - 8) / 2);
      const data = new Float32Array(count);
      for (let i = 0; i < count; i++) data[i] = view.getInt16(offset + 8 + i * 2, true) / 32768;
      return { sampleRate, channels, data };
    }
    offset += 8 + size + (size % 2);
  }
  throw new Error("WAV sem bloco data");
}

export function writeWav(pcm: Pcm): Uint8Array {
  const { sampleRate, channels, data } = pcm;
  const buffer = new ArrayBuffer(44 + data.length * 2);
  const view = new DataView(buffer);
  const ascii = (at: number, text: string) => [...text].forEach((c, i) => view.setUint8(at + i, c.charCodeAt(0)));
  ascii(0, "RIFF");
  view.setUint32(4, 36 + data.length * 2, true);
  ascii(8, "WAVE");
  ascii(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, channels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * channels * 2, true);
  view.setUint16(32, channels * 2, true);
  view.setUint16(34, 16, true);
  ascii(36, "data");
  view.setUint32(40, data.length * 2, true);
  for (let i = 0; i < data.length; i++) {
    const s = Math.max(-1, Math.min(1, data[i]));
    view.setInt16(44 + i * 2, s < 0 ? s * 32768 : s * 32767, true);
  }
  return new Uint8Array(buffer);
}

export const durationOf = (pcm: Pcm) => pcm.data.length / pcm.channels / pcm.sampleRate;

/** Corta silêncio no começo e no fim (limiar em amplitude). */
export function trimSilence(pcm: Pcm, threshold = 0.012, keep = 0.03): Pcm {
  const { data, channels, sampleRate } = pcm;
  let start = 0;
  let end = data.length;
  while (start < end && Math.abs(data[start]) < threshold) start++;
  while (end > start && Math.abs(data[end - 1]) < threshold) end--;
  const pad = Math.floor(keep * sampleRate) * channels;
  start = Math.max(0, start - pad);
  end = Math.min(data.length, end + pad);
  start -= start % channels;
  return { ...pcm, data: data.slice(start, end) };
}

export function silence(seconds: number, sampleRate: number, channels = 1): Float32Array {
  return new Float32Array(Math.round(seconds * sampleRate) * channels);
}

export function concat(parts: Float32Array[]): Float32Array {
  const out = new Float32Array(parts.reduce((n, p) => n + p.length, 0));
  let at = 0;
  for (const p of parts) {
    out.set(p, at);
    at += p.length;
  }
  return out;
}

/** Normaliza o pico para `peak`. */
export function normalize(data: Float32Array, peak = 0.89): Float32Array {
  let max = 0;
  for (const v of data) max = Math.max(max, Math.abs(v));
  if (!max) return data;
  const k = peak / max;
  return data.map((v) => v * k);
}
