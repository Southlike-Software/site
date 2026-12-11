// O cliente chega (anúncio, conteúdo, indicação) e a venda vaza no meio.
import { useCurrentFrame } from "remotion";
import { cue } from "../timing";
import { mono, night, sans } from "../theme";
import { Layer, pop, ramp } from "../components/ui";

const LEAK = "#ff8f80";

const sources = [
  { label: "Anúncio", word: "anúncio" },
  { label: "Conteúdo", word: "conteúdo" },
  { label: "Indicação", word: "indicação" },
];

const leaks = [
  { label: "Mensagem sem resposta", word: "mensagem", icon: "clock" },
  { label: "Carrinho parado", word: "carrinho", icon: "cart" },
  { label: "Equipe copiando conversa para o sistema", word: "copiando", icon: "copy" },
] as const;

function Icon({ name }: { name: "clock" | "cart" | "copy" }) {
  const common = { width: 40, height: 40, viewBox: "0 0 24 24", fill: "none", stroke: LEAK, strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "clock")
    return (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </svg>
    );
  if (name === "cart")
    return (
      <svg {...common}>
        <path d="M3 4h2l2.4 11h10.2L20 8H6.2" />
        <circle cx="9" cy="19.5" r="1.3" />
        <circle cx="17" cy="19.5" r="1.3" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="8" y="8" width="12" height="12" rx="2" />
      <path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3" />
    </svg>
  );
}

export function Problem() {
  const f = useCurrentFrame();
  const lose = cue("problem", "perde");
  const brokenP = ramp(f, lose, lose + 14);
  const convP = pop(f, cue("problem", "Você", { offset: 0.2 }));
  const saleP = pop(f, cue("problem", "Mas", { offset: -0.2 }));

  const midX = 960;
  const y = 360;

  return (
    <Layer style={{ fontFamily: sans, color: night.tinta }}>
      {/* linhas: fontes → conversa → venda */}
      <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
        {sources.map((s, i) => {
          const p = ramp(f, cue("problem", s.word), cue("problem", s.word) + 12);
          const sy = y - 120 + i * 120;
          return (
            <path
              key={s.label}
              d={`M 520 ${sy} C 650 ${sy}, 700 ${y}, ${midX - 150} ${y}`}
              stroke={night.sinal}
              strokeWidth={3}
              fill="none"
              strokeDasharray="10 12"
              strokeDashoffset={-f * 1.5}
              opacity={p * 0.9}
            />
          );
        })}
        <path
          d={`M ${midX + 150} ${y} L 1390 ${y}`}
          stroke={brokenP > 0.5 ? night.linha : night.sinal}
          strokeWidth={3}
          strokeDasharray={brokenP > 0.5 ? "4 18" : "10 12"}
          strokeDashoffset={-f * 1.5}
          opacity={saleP}
        />
      </svg>

      {sources.map((s, i) => {
        const p = pop(f, cue("problem", s.word, { offset: -0.1 }));
        return (
          <div
            key={s.label}
            style={{
              position: "absolute",
              left: 260,
              top: y - 120 + i * 120 - 34,
              width: 260,
              height: 68,
              borderRadius: 999,
              border: `2px solid ${night.linha}`,
              background: night.superficie,
              display: "grid",
              placeItems: "center",
              fontSize: 30,
              fontWeight: 580,
              opacity: p,
              transform: `translateX(${(1 - p) * -30}px)`,
            }}
          >
            {s.label}
          </div>
        );
      })}

      <div
        style={{
          position: "absolute",
          left: midX - 150,
          top: y - 70,
          width: 300,
          height: 140,
          borderRadius: 24,
          background: night.escuro,
          display: "grid",
          placeItems: "center",
          fontSize: 38,
          fontWeight: 650,
          opacity: convP,
          transform: `scale(${0.9 + 0.1 * convP})`,
        }}
      >
        Conversa
      </div>

      <div
        style={{
          position: "absolute",
          left: 1390,
          top: y - 70,
          width: 260,
          height: 140,
          borderRadius: 24,
          border: `2px dashed ${brokenP > 0.5 ? night.linha : night.sinal}`,
          display: "grid",
          placeItems: "center",
          fontSize: 38,
          fontWeight: 650,
          color: brokenP > 0.5 ? night.chumbo : night.tinta,
          opacity: saleP,
        }}
      >
        Venda
      </div>

      {leaks.map((l, i) => {
        const at = cue("problem", l.word);
        const p = pop(f, at, 16);
        const x = 300 + i * 450;
        return (
          <div key={l.label}>
            <svg width={1920} height={1080} style={{ position: "absolute", inset: 0 }}>
              <path
                d={`M ${midX} ${y + 70} C ${midX} ${y + 160}, ${x + 190} ${y + 150}, ${x + 190} ${y + 250}`}
                stroke={LEAK}
                strokeWidth={2.5}
                fill="none"
                strokeDasharray="6 10"
                opacity={p * 0.8}
              />
            </svg>
            <div
              style={{
                position: "absolute",
                left: x,
                top: y + 250,
                width: 380,
                minHeight: 170,
                padding: "26px 28px",
                borderRadius: 22,
                background: night.superficie,
                border: `1.5px solid ${night.linha}`,
                display: "grid",
                gap: 14,
                alignContent: "start",
                opacity: p,
                transform: `translateY(${(1 - p) * -40}px)`,
              }}
            >
              <Icon name={l.icon} />
              <div style={{ fontSize: 31, fontWeight: 600, lineHeight: 1.2 }}>{l.label}</div>
            </div>
          </div>
        );
      })}

      <div style={{ position: "absolute", left: 260, top: 110, fontFamily: mono, fontSize: 24, color: night.chumbo, opacity: convP }}>
        Onde a venda se perde
      </div>
    </Layer>
  );
}
