// O agente no centro, ligado ao canal, aos roteiros e aos sistemas.
import { useCurrentFrame } from "remotion";
import { cue } from "../timing";
import { night, sans } from "../theme";
import { Brand, Layer, Mark, pop } from "../components/ui";
import { store } from "../data/demo";

const nodes = [
  { label: "WhatsApp", word: "WhatsApp", offset: 0, angle: 180 },
  { label: "Roteiros de venda", word: "roteiros", offset: 0, angle: 230 },
  { label: "ERP", word: "sistemas", offset: 0, angle: 310 },
  { label: "CRM", word: "sistemas", offset: 0.15, angle: 0 },
  { label: "Pagamento", word: "sistemas", offset: 0.3, angle: 50 },
  { label: "Agenda", word: "sistemas", offset: 0.45, angle: 130 },
];

export function Intro() {
  const f = useCurrentFrame();
  const brandP = pop(f, cue("intro", "Southlike", { offset: -0.2 }));
  const agentP = pop(f, cue("intro", "agente"));
  const fakeP = pop(f, cue("intro", "loja", { offset: -0.1 }));
  const cx = 960;
  const cy = 470;
  const rx = 560;
  const ry = 250;

  return (
    <Layer style={{ fontFamily: sans, color: night.tinta }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 90, display: "flex", justifyContent: "center", opacity: brandP, transform: `translateY(${(1 - brandP) * 20}px)` }}>
        <Brand size={64} />
      </div>

      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {nodes.map((n) => {
          const p = pop(f, cue("intro", n.word, { offset: n.offset }));
          const a = (n.angle * Math.PI) / 180;
          const x = cx + Math.cos(a) * rx;
          const y = cy + Math.sin(a) * ry;
          return (
            <line
              key={n.label}
              x1={cx}
              y1={cy}
              x2={cx + (x - cx) * p}
              y2={cy + (y - cy) * p}
              stroke={night.sinal}
              strokeWidth={3}
              strokeDasharray="10 12"
              strokeDashoffset={-f * 1.6}
              opacity={0.85}
            />
          );
        })}
      </svg>

      {nodes.map((n) => {
        const p = pop(f, cue("intro", n.word, { offset: n.offset }));
        const a = (n.angle * Math.PI) / 180;
        const x = cx + Math.cos(a) * rx;
        const y = cy + Math.sin(a) * ry;
        return (
          <div
            key={n.label}
            style={{
              position: "absolute",
              left: x,
              top: y,
              transform: `translate(-50%, -50%) scale(${0.7 + 0.3 * p})`,
              opacity: p,
              padding: "18px 30px",
              borderRadius: 18,
              background: night.superficie,
              border: `2px solid ${night.linha}`,
              fontSize: 32,
              fontWeight: 600,
              whiteSpace: "nowrap",
            }}
          >
            {n.label}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: cx,
          top: cy,
          transform: `translate(-50%, -50%) scale(${0.8 + 0.2 * agentP})`,
          opacity: agentP,
          display: "grid",
          justifyItems: "center",
          gap: 14,
          padding: "30px 40px",
          borderRadius: 28,
          background: night.sinal,
          color: night.sobreSinal,
          boxShadow: `0 0 0 ${10 + 6 * Math.sin(f / 8)}px rgba(106,166,255,0.14)`,
        }}
      >
        <Mark size={70} color={night.sobreSinal} />
        <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.02em" }}>Agente de IA</div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 820,
          display: "flex",
          justifyContent: "center",
          opacity: fakeP,
          transform: `translateY(${(1 - fakeP) * 20}px)`,
        }}
      >
        <div style={{ padding: "14px 26px", borderRadius: 12, border: `2px solid ${night.marca}`, color: night.sinalClaro, fontSize: 30, fontWeight: 600 }}>
          Exemplo a seguir: {store.notice.toLowerCase()}
        </div>
      </div>
    </Layer>
  );
}
