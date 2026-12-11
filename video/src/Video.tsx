import { AbsoluteFill, Audio, getInputProps, Sequence, staticFile, useCurrentFrame, interpolate } from "remotion";
import { Captions } from "./components/Captions";
import { Brand, window_ } from "./components/ui";
import { approved, chat, log, timeSkip, type Cue } from "./data/demo";
import { Demo } from "./scenes/Demo";
import { Hook } from "./scenes/Hook";
import { Intro } from "./scenes/Intro";
import { Problem } from "./scenes/Problem";
import { Cta, Process } from "./scenes/Close";
import { allWords, cue, FPS, manifest, segFrom, TOTAL_FRAMES } from "./timing";
import { night, sans } from "./theme";

const scenes = [
  { from: 0, to: segFrom("problem") - 8, C: Hook },
  { from: segFrom("problem") - 8, to: segFrom("intro") - 8, C: Problem },
  { from: segFrom("intro") - 8, to: segFrom("inbound") - 10, C: Intro },
  { from: segFrom("inbound") - 10, to: segFrom("process") - 8, C: Demo },
  { from: segFrom("process") - 8, to: segFrom("cta") - 8, C: Process },
  { from: segFrom("cta") - 8, to: TOTAL_FRAMES + 30, C: Cta },
];

const at = (c: Cue) => cue(c.seg, c.word, { nth: c.nth, offset: c.offset });

const sfx = [
  ...chat.map((m) => ({ f: at(m.cue), file: m.from === "cliente" ? "audio/sfx-in.wav" : "audio/sfx-out.wav", v: 0.35 })),
  ...log.map((e) => ({ f: at(e.cue) + 2, file: "audio/sfx-tick.wav", v: 0.18 })),
  { f: at(timeSkip.at) - 6, file: "audio/sfx-whoosh.wav", v: 0.3 },
  { f: at(approved.at), file: "audio/sfx-ok.wav", v: 0.35 },
];

/** A trilha abaixa enquanto alguém fala. */
const speaking = (frame: number) => {
  const t = frame / FPS;
  return allWords.some((w) => t >= w.start - 0.15 && t <= w.end + 0.25);
};

function Background() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: night.pagina }}>
      <AbsoluteFill
        style={{
          backgroundImage: `radial-gradient(rgba(156,194,255,0.09) 1.5px, transparent 1.5px)`,
          backgroundSize: "36px 36px",
          backgroundPosition: `${(f * 0.15) % 36}px 0px`,
        }}
      />
      <AbsoluteFill style={{ background: `radial-gradient(1100px 700px at 50% 42%, rgba(27,50,118,0.55), transparent 70%)` }} />
    </AbsoluteFill>
  );
}

export function Vsl() {
  const f = useCurrentFrame();
  const demoOn = f >= segFrom("inbound") - 10 && f < segFrom("process") - 8;
  const fadeOut = interpolate(f, [TOTAL_FRAMES - 12, TOTAL_FRAMES], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ fontFamily: sans, opacity: fadeOut }}>
      <Background />
      {scenes.map(({ from, to, C }, i) => {
        const v = window_(f, from, to, 14);
        if (v <= 0) return null;
        return (
          <AbsoluteFill key={i} style={{ opacity: v, transform: `scale(${0.985 + 0.015 * v})` }}>
            <C />
          </AbsoluteFill>
        );
      })}
      {!demoOn && f < segFrom("cta") && (f < segFrom("intro") - 8 || f >= segFrom("process") - 8) && (
        <div style={{ position: "absolute", left: 64, top: 52, opacity: 0.9 }}>
          <Brand size={40} />
        </div>
      )}
      {!getInputProps().poster && <Captions />}

      {manifest.segments.map((s) => (
        <Sequence key={s.id} from={segFrom(s.id)} durationInFrames={Math.ceil(s.duration * FPS) + 6}>
          <Audio src={staticFile(s.file)} />
        </Sequence>
      ))}
      <Audio src={staticFile("audio/music.wav")} volume={(frame) => (speaking(frame) ? 0.1 : 0.2)} />
      {sfx.map((s, i) => (
        <Sequence key={i} from={Math.max(0, s.f)} durationInFrames={50}>
          <Audio src={staticFile(s.file)} volume={s.v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}

export const durationInFrames = TOTAL_FRAMES;
