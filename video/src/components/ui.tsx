import type { CSSProperties, ReactNode } from "react";
import { interpolate, spring } from "remotion";
import { FPS } from "../timing";
import { night, sans } from "../theme";

/** 0 → 1 com mola a partir do quadro `at`. */
export const pop = (f: number, at: number, damping = 18, mass = 0.7) =>
  spring({ frame: f - at, fps: FPS, config: { damping, mass, stiffness: 140 } });

/** 0 → 1 linear e suave entre dois quadros. */
export const ramp = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: (x) => 1 - Math.pow(1 - x, 3) });

/** Visibilidade de uma cena: entra em `from`, sai em `to`, com fade de `fade` quadros. */
export const window_ = (f: number, from: number, to: number, fade = 12) =>
  Math.min(ramp(f, from - fade / 2, from + fade / 2), 1 - ramp(f, to - fade / 2, to + fade / 2));

export function Mark({ size = 40, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg viewBox="0 0 40 100" width={size * 0.4} height={size} fill={color} aria-hidden>
      <path fillRule="evenodd" d="M20 0 38 50 24.6 87.2 20 91.5 15.4 87.2 2 50ZM20 39.5a10.5 10.5 0 1 0 0 21 10.5 10.5 0 0 0 0-21Z" />
      <path d="M16.9 91.3 20 94.4 23.1 91.3 20 100Z" />
    </svg>
  );
}

/** Selo da marca: o símbolo num quadrado azul, como no cabeçalho do site. */
export function Brand({ size = 56, label = true }: { size?: number; label?: boolean }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3, fontFamily: sans }}>
      <div
        style={{
          width: size,
          height: size,
          borderRadius: size * 0.25,
          background: night.sinal,
          display: "grid",
          placeItems: "center",
        }}
      >
        <Mark size={size * 0.66} color={night.sobreSinal} />
      </div>
      {label && (
        <span style={{ fontSize: size * 0.6, fontWeight: 660, letterSpacing: "-0.03em", color: night.tinta }}>Southlike</span>
      )}
    </div>
  );
}

export function Check({ size = 18, color = "currentColor", width = 2.4 }: { size?: number; color?: string; width?: number }) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round">
      <path d="m2.5 6.4 2.3 2.3 4.7-5.2" />
    </svg>
  );
}

export function Layer({ style, children }: { style?: CSSProperties; children: ReactNode }) {
  return <div style={{ position: "absolute", inset: 0, ...style }}>{children}</div>;
}

/** Faz a altura crescer de 0 até o natural (truque do grid 0fr → 1fr). */
export function Grow({ p, children, style }: { p: number; children: ReactNode; style?: CSSProperties }) {
  return (
    <div style={{ display: "grid", gridTemplateRows: `${Math.max(0, Math.min(1, p))}fr`, ...style }}>
      <div style={{ minHeight: 0, overflow: "hidden" }}>{children}</div>
    </div>
  );
}
