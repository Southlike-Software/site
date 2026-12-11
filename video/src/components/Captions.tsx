// Legenda aberta (queimada no vídeo): quem assiste sem som acompanha, e o
// vídeo já nasce acessível. Frases curtas, uma linha, no rodapé.
import { useCurrentFrame } from "remotion";
import { allWords, FPS } from "../timing";
import { sans } from "../theme";
import { ramp } from "./ui";

interface Chunk {
  text: string;
  start: number;
  end: number;
}

const MAX = 44;

function build(): Chunk[] {
  const chunks: Chunk[] = [];
  let cur: typeof allWords = [];
  const flush = () => {
    if (!cur.length) return;
    chunks.push({ text: cur.map((w) => w.text).join(" "), start: cur[0].start, end: cur[cur.length - 1].end });
    cur = [];
  };
  allWords.forEach((w, i) => {
    const next = allWords[i + 1];
    const len = [...cur, w].map((x) => x.text).join(" ").length;
    if (cur.length && len > MAX) flush();
    cur.push(w);
    const text = cur.map((x) => x.text).join(" ");
    const sentenceEnd = /[.!?]$/.test(w.text) || !next || next.seg !== w.seg || next.sentence !== w.sentence;
    const softBreak = /[,:]$/.test(w.text) && text.length > 22;
    if (sentenceEnd || softBreak) flush();
  });
  flush();
  // Cada pedaço fica até o próximo começar, se a pausa for curta.
  return chunks.map((c, i) => {
    const next = chunks[i + 1];
    const end = next && next.start - c.end < 0.9 ? next.start : c.end + 0.35;
    return { ...c, end };
  });
}

const chunks = build();

export function Captions() {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = chunks.find((x) => t >= x.start - 0.05 && t < x.end);
  if (!c) return null;
  const inP = ramp(f, (c.start - 0.05) * FPS, (c.start + 0.12) * FPS);
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: 56, display: "flex", justifyContent: "center", pointerEvents: "none" }}>
      <div
        style={{
          fontFamily: sans,
          fontSize: 44,
          fontWeight: 560,
          letterSpacing: "-0.01em",
          lineHeight: 1.25,
          color: "#ffffff",
          background: "rgba(7, 12, 26, 0.82)",
          padding: "12px 28px 14px",
          borderRadius: 14,
          maxWidth: 1500,
          textAlign: "center",
          opacity: 0.4 + 0.6 * inP,
          transform: `translateY(${(1 - inP) * 6}px)`,
        }}
      >
        {c.text}
      </div>
    </div>
  );
}
