// Como funciona (três passos, uma sequência de verdade) e o convite final.
import { useCurrentFrame } from "remotion";
import { cue } from "../timing";
import { mono, night, sans } from "../theme";
import { Brand, Check, Layer, pop } from "../components/ui";

const steps = [
  { n: "1", title: "Conversa", text: "30 minutos, sem custo.", word: "conversa" },
  { n: "2", title: "Diagnóstico", text: "Escopo, prazo e valor fechados.", word: "diagnóstico" },
  { n: "3", title: "Implementação", text: "Construído, integrado e no ar com a sua equipe.", word: "construímos" },
];

export function Process() {
  const f = useCurrentFrame();
  const headP = pop(f, cue("process", "Cada", { offset: 0.1 }));
  const notP = pop(f, cue("process", "robô"));
  return (
    <Layer style={{ fontFamily: sans, color: night.tinta }}>
      <div style={{ position: "absolute", left: 180, top: 150, opacity: headP, transform: `translateY(${(1 - headP) * 20}px)` }}>
        <div style={{ fontSize: 76, fontWeight: 650, letterSpacing: "-0.035em", lineHeight: 1.05 }}>Feito para a sua operação</div>
        <div style={{ marginTop: 18, fontSize: 34, color: night.chumbo, opacity: notP }}>As suas ferramentas, os seus roteiros. Nada de robô pronto.</div>
      </div>
      <div style={{ position: "absolute", left: 180, right: 180, top: 470, display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 40 }}>
        {steps.map((s) => {
          const p = pop(f, cue("process", s.word, { offset: -0.1 }));
          return (
            <div
              key={s.n}
              style={{
                opacity: p,
                transform: `translateY(${(1 - p) * 40}px)`,
                padding: "34px 36px 40px",
                borderRadius: 24,
                background: night.superficie,
                border: `1.5px solid ${night.linha}`,
                display: "grid",
                gap: 14,
              }}
            >
              <span
                style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  border: `2.5px solid ${night.sinal}`,
                  color: night.sinalClaro,
                  display: "grid",
                  placeItems: "center",
                  fontFamily: mono,
                  fontSize: 28,
                  fontWeight: 600,
                }}
              >
                {s.n}
              </span>
              <span style={{ fontSize: 44, fontWeight: 650, letterSpacing: "-0.02em" }}>{s.title}</span>
              <span style={{ fontSize: 30, color: night.chumbo, lineHeight: 1.35 }}>{s.text}</span>
            </div>
          );
        })}
      </div>
    </Layer>
  );
}

const terms = [
  { label: "Mensalidade fixa", word: "Mensalidade" },
  { label: "Sem cobrança por conversa ou venda", word: "cobrança" },
  { label: "Garantia de 30 dias", word: "garantia" },
];

export function Cta() {
  const f = useCurrentFrame();
  const cardP = pop(f, cue("cta", "responda", { offset: -0.2 }));
  const timeP = pop(f, cue("cta", "horário", { offset: -0.2 }));
  const bob = Math.sin(f / 6) * 8;
  return (
    <Layer style={{ fontFamily: sans, color: night.tinta }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110 + 300 * (1 - cardP), display: "flex", justifyContent: "center", gap: 22, transform: `scale(${1.25 - 0.25 * cardP})` }}>
        {terms.map((t) => {
          const p = pop(f, cue("cta", t.word, { offset: -0.1 }));
          return (
            <div
              key={t.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "16px 26px",
                borderRadius: 999,
                border: `2px solid ${night.linha}`,
                background: night.superficie,
                fontSize: 30,
                fontWeight: 600,
                opacity: p,
                transform: `translateY(${(1 - p) * 20}px)`,
              }}
            >
              <span style={{ width: 34, height: 34, borderRadius: 17, background: night.sinal, display: "grid", placeItems: "center" }}>
                <Check size={18} color={night.sobreSinal} />
              </span>
              {t.label}
            </div>
          );
        })}
      </div>

      <div
        style={{
          position: "absolute",
          left: 260,
          right: 260,
          top: 300,
          padding: "56px 64px",
          borderRadius: 32,
          background: night.escuro,
          display: "grid",
          justifyItems: "center",
          gap: 22,
          textAlign: "center",
          opacity: cardP,
          transform: `scale(${0.94 + 0.06 * cardP})`,
        }}
      >
        <Brand size={60} />
        <div style={{ fontSize: 66, fontWeight: 660, letterSpacing: "-0.035em", lineHeight: 1.08, maxWidth: 1100 }}>
          Responda algumas perguntas e escolha um horário
        </div>
        <div style={{ fontSize: 34, color: "#c9d4ee", opacity: timeP }}>Conversa de 30 minutos, sem custo e sem compromisso.</div>
        <svg width={64} height={64} viewBox="0 0 24 24" fill="none" stroke={night.sinalClaro} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" style={{ transform: `translateY(${bob}px)`, opacity: timeP }}>
          <path d="M12 4v15M5 12l7 7 7-7" />
        </svg>
      </div>
    </Layer>
  );
}
