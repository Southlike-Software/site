// A demonstração: à esquerda a conversa, à direita o que acontece por baixo
// (integrações acendendo e o registro de cada passo). Mesma linguagem da
// janela "Exemplo" do site, no tema claro.
import { interpolate, useCurrentFrame } from "remotion";
import { approved, chat, checkout, log, scriptMoments, store, timeSkip, tools, type Cue, type Tool } from "../data/demo";
import { scriptById } from "../data/sales-scripts";
import { cue } from "../timing";
import { day, mono, night, sans } from "../theme";
import { Check, Grow, Layer, Mark, pop, ramp } from "../components/ui";

const at = (c: Cue) => cue(c.seg, c.word, { nth: c.nth, offset: c.offset });

const WIN = { x: 100, y: 64, w: 1720, h: 820 };
const BAR = 72;
const CHAT_W = 650;
const HUB_H = 250;

const chatAt = chat.map((m) => ({ ...m, f: at(m.cue) }));
const logAt = log.map((e) => ({ ...e, f: at(e.cue) }));

/** Quadros em que cada ferramenta foi acionada (para acender no diagrama). */
const hits: Record<Tool, number[]> = Object.fromEntries(tools.map((t) => [t, [] as number[]])) as Record<Tool, number[]>;
logAt.forEach((e) => hits[e.tool].push(e.f));
chatAt.forEach((m) => hits.WhatsApp.push(m.f));

function Bubble({ m, f }: { m: (typeof chatAt)[number]; f: number }) {
  const p = pop(f, m.f);
  const mine = m.from === "agente";
  return (
    <Grow p={Math.min(1, p * 1.4)}>
      <div style={{ display: "flex", justifyContent: mine ? "flex-end" : "flex-start", paddingTop: 14 }}>
        <div
          style={{
            maxWidth: "86%",
            padding: "14px 18px 12px",
            borderRadius: 20,
            borderBottomLeftRadius: mine ? 20 : 6,
            borderBottomRightRadius: mine ? 6 : 20,
            background: mine ? day.escuro : day.superficie,
            border: mine ? "none" : `1.5px solid ${day.linha}`,
            color: mine ? day.sobreEscuro : day.tinta,
            fontSize: 25,
            lineHeight: 1.38,
            opacity: p,
            transform: `translateY(${(1 - p) * 18}px)`,
          }}
        >
          {mine && (
            <span
              style={{
                display: "inline-block",
                marginRight: 10,
                padding: "1px 8px",
                borderRadius: 6,
                background: day.sinal,
                color: "#fff",
                fontSize: 17,
                fontWeight: 700,
                verticalAlign: "0.12em",
              }}
            >
              IA
            </span>
          )}
          {m.kind === "link" ? (
            <>
              <span>Aqui está o link do kit:</span>
              <div style={{ marginTop: 12, background: "#fff", color: day.tinta, borderRadius: 14, padding: "14px 16px", display: "grid", gap: 4 }}>
                <span style={{ fontWeight: 650 }}>{store.kit}: Tênis Vento + meia</span>
                <span style={{ fontFamily: mono, fontSize: 22, color: day.chumbo }}>{store.price}</span>
                <span
                  style={{
                    marginTop: 8,
                    justifySelf: "start",
                    padding: "6px 16px",
                    borderRadius: 10,
                    background: day.sinal,
                    color: "#fff",
                    fontWeight: 650,
                    fontSize: 22,
                  }}
                >
                  Pagar agora
                </span>
              </div>
              <div style={{ marginTop: 10, color: day.sobreEscuroSuave, fontSize: 22 }}>{m.text}</div>
            </>
          ) : (
            m.text
          )}
          <div style={{ fontFamily: mono, fontSize: 16, textAlign: "right", marginTop: 4, color: mine ? day.sobreEscuroSuave : day.chumbo }}>{m.time}</div>
        </div>
      </div>
    </Grow>
  );
}

function Event({ e, f }: { e: (typeof logAt)[number]; f: number }) {
  const p = pop(f, e.f);
  return (
    <Grow p={Math.min(1, p * 1.4)}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "34px 1fr auto",
          columnGap: 16,
          rowGap: 2,
          alignItems: "start",
          padding: "14px 0",
          borderTop: `1px solid ${day.linha}`,
          opacity: p,
          transform: `translateX(${(1 - p) * 24}px)`,
        }}
      >
        <span style={{ gridRow: "span 2", width: 30, height: 30, borderRadius: 15, background: day.sinal, display: "grid", placeItems: "center", marginTop: 2 }}>
          <Check size={16} color="#fff" />
        </span>
        <span style={{ fontSize: 24, fontWeight: 650 }}>
          {e.system}
          {e.time && <span style={{ fontFamily: mono, fontSize: 18, fontWeight: 450, color: day.chumbo, marginLeft: 12 }}>{e.time}</span>}
        </span>
        <span
          style={{
            gridRow: "span 2",
            alignSelf: "center",
            padding: "4px 12px",
            borderRadius: 8,
            background: day.painel,
            border: `1px solid ${day.linha}`,
            fontSize: 18,
            fontWeight: 600,
            color: day.chumbo,
            whiteSpace: "nowrap",
          }}
        >
          {e.tool}
        </span>
        <span style={{ fontSize: 23, color: day.chumbo, lineHeight: 1.35 }}>{e.text}</span>
      </div>
    </Grow>
  );
}

function Hub({ f }: { f: number }) {
  const left = 40;
  const agentW = 210;
  const cols = 4;
  const chipW = 158;
  const chipH = 64;
  const gapX = 18;
  const gridX = left + agentW + 70;
  const rowsY = [48, 140];
  const agentY = (rowsY[0] + rowsY[1] + chipH) / 2;

  const chips = tools.map((t, i) => {
    const x = gridX + (i % cols) * (chipW + gapX);
    const y = rowsY[Math.floor(i / cols)];
    const last = hits[t].filter((h) => h <= f + 8).pop();
    const glow = last === undefined ? 0 : interpolate(f - last, [-8, 0, 40, 60], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const pulse = last === undefined ? -1 : ramp(f, last - 8, last + 2);
    return { t, x, y, glow, pulse, used: last !== undefined };
  });

  return (
    <div style={{ position: "relative", height: HUB_H, borderBottom: `1px solid ${day.linha}` }}>
      <svg width="100%" height={HUB_H} style={{ position: "absolute", inset: 0 }}>
        {chips.map((c) => {
          const x1 = left + agentW;
          const y1 = agentY;
          const x2 = c.x;
          const y2 = c.y + chipH / 2;
          const mx = (x1 + x2) / 2;
          const d = `M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`;
          // ponto viajando do agente até a ferramenta
          const t = c.pulse;
          const bx = (u: number) => (1 - u) ** 3 * x1 + 3 * (1 - u) ** 2 * u * mx + 3 * (1 - u) * u ** 2 * mx + u ** 3 * x2;
          const by = (u: number) => (1 - u) ** 3 * y1 + 3 * (1 - u) ** 2 * u * y1 + 3 * (1 - u) * u ** 2 * y2 + u ** 3 * y2;
          return (
            <g key={c.t}>
              <path d={d} fill="none" stroke={c.glow > 0.05 ? day.sinal : day.linha} strokeWidth={c.glow > 0.05 ? 3 : 2} />
              {t > 0 && t < 1 && <circle cx={bx(t)} cy={by(t)} r={7} fill={day.sinal} />}
            </g>
          );
        })}
      </svg>
      <div
        style={{
          position: "absolute",
          left,
          top: agentY - 52,
          width: agentW,
          height: 104,
          borderRadius: 20,
          background: day.sinal,
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 14,
          fontSize: 28,
          fontWeight: 700,
          boxShadow: `0 0 0 ${6 + 4 * Math.sin(f / 7)}px rgba(34,87,245,0.12)`,
        }}
      >
        <Mark size={44} color="#fff" />
        Agente
      </div>
      {chips.map((c) => (
        <div
          key={c.t}
          style={{
            position: "absolute",
            left: c.x,
            top: c.y,
            width: chipW,
            height: chipH,
            borderRadius: 14,
            display: "grid",
            placeItems: "center",
            fontSize: 22,
            fontWeight: 620,
            background: c.glow > 0.05 ? `rgba(34,87,245,${0.1 * c.glow})` : day.superficie,
            border: `2px solid ${c.glow > 0.05 ? day.sinal : day.linha}`,
            color: c.used ? day.tinta : day.chumbo,
            transform: `scale(${1 + 0.06 * c.glow})`,
          }}
        >
          {c.t}
        </div>
      ))}
    </div>
  );
}

function ScriptCard({ f }: { f: number }) {
  return (
    <>
      {scriptMoments.map((m) => {
        const a = at(m.from);
        const b = at(m.to);
        const p = Math.min(pop(f, a), 1 - ramp(f, b, b + 10));
        if (p <= 0.01) return null;
        const s = scriptById[m.id];
        return (
          <div key={m.id}>
          <div style={{ position: "absolute", left: CHAT_W, right: 0, top: BAR + HUB_H, bottom: 0, background: `rgba(255,255,255,${0.78 * p})` }} />
          <div
            style={{
              position: "absolute",
              right: 60,
              top: BAR + HUB_H + 90,
              width: 900,
              padding: "28px 34px",
              borderRadius: 22,
              background: day.superficie,
              borderLeft: `10px solid ${day.sinal}`,
              boxShadow: "0 30px 70px -20px rgba(18,26,43,0.45)",
              opacity: p,
              transform: `translateY(${(1 - p) * 30}px) scale(${0.96 + 0.04 * p})`,
              display: "grid",
              gap: 10,
            }}
          >
            <span style={{ fontSize: 22, fontWeight: 600, color: day.sinalTexto }}>Roteiro do comercial</span>
            <span style={{ fontSize: 38, fontWeight: 680, letterSpacing: "-0.02em" }}>{s.name}</span>
            <span style={{ fontSize: 27, lineHeight: 1.4 }}>{s.rule}</span>
            <span style={{ fontSize: 22, color: day.chumbo }}>Nunca: {s.never.charAt(0).toLowerCase() + s.never.slice(1)}</span>
          </div>
          </div>
        );
      })}
    </>
  );
}

function Checkout({ f }: { f: number }) {
  const a = at(checkout.open);
  const stall = at(checkout.stall);
  const b = at(checkout.close);
  const p = Math.min(pop(f, a), 1 - ramp(f, b, b + 10));
  if (p <= 0.01) return null;
  const progress = interpolate(f, [a + 6, stall], [0, checkout.stallAt], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const stalled = f >= stall;
  return (
    <div
      style={{
        position: "absolute",
        left: 40,
        top: BAR + 150,
        width: CHAT_W - 80,
        padding: "26px 28px",
        borderRadius: 22,
        background: day.superficie,
        boxShadow: "0 30px 70px -20px rgba(18,26,43,0.5)",
        opacity: p,
        transform: `translateY(${(1 - p) * 30}px)`,
        display: "grid",
        gap: 18,
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <span style={{ fontSize: 26, fontWeight: 680 }}>Checkout</span>
        <span style={{ fontSize: 20, color: day.chumbo }}>{store.name}</span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22 }}>
        <span>{store.kit}</span>
        <span style={{ fontFamily: mono }}>{store.price}</span>
      </div>
      <div style={{ position: "relative", height: 90 }}>
        <div style={{ position: "absolute", left: 20, right: 20, top: 18, height: 4, background: day.linha, borderRadius: 2 }} />
        <div style={{ position: "absolute", left: 20, top: 18, height: 4, width: `calc((100% - 40px) * ${progress / (checkout.steps.length - 1)})`, background: day.sinal, borderRadius: 2 }} />
        {checkout.steps.map((s, i) => {
          const done = progress >= i - 0.01;
          const here = stalled && i === checkout.stallAt;
          return (
            <div
              key={s}
              style={{
                position: "absolute",
                left: `calc(20px + (100% - 40px) * ${i / (checkout.steps.length - 1)})`,
                top: 0,
                transform: "translateX(-50%)",
                display: "grid",
                justifyItems: "center",
                gap: 10,
              }}
            >
              <span
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  background: done ? day.sinal : day.superficie,
                  border: `3px solid ${done ? day.sinal : day.linha}`,
                  boxShadow: here ? `0 0 0 ${8 + 5 * Math.sin(f / 5)}px rgba(180,35,24,0.18)` : undefined,
                }}
              />
              <span style={{ fontSize: 18, fontWeight: here ? 700 : 500, color: here ? "#b42318" : day.chumbo, whiteSpace: "nowrap" }}>{s}</span>
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 22, fontWeight: 600, color: "#b42318", opacity: stalled ? 1 : 0 }}>Carla parou aqui e fechou a página.</div>
    </div>
  );
}

function TimeSkip({ f }: { f: number }) {
  const a = at(timeSkip.at);
  const p = Math.min(ramp(f, a - 4, a + 6), 1 - ramp(f, a + 44, a + 54));
  if (p <= 0.01) return null;
  const roll = ramp(f, a + 4, a + 36);
  const [h1, m1] = timeSkip.from.split(":").map(Number);
  const [h2, m2] = timeSkip.to.split(":").map(Number);
  const mins = Math.round(h1 * 60 + m1 + (h2 * 60 + m2 - h1 * 60 - m1) * roll);
  const clock = `${String(Math.floor(mins / 60)).padStart(2, "0")}:${String(mins % 60).padStart(2, "0")}`;
  return (
    <Layer style={{ background: `rgba(10,16,32,${0.95 * p})`, display: "grid", placeItems: "center", borderRadius: 24 }}>
      <div style={{ display: "grid", justifyItems: "center", gap: 10, opacity: p, color: night.tinta }}>
        <span style={{ fontFamily: mono, fontSize: 150, fontWeight: 500, letterSpacing: "-0.04em" }}>{clock}</span>
        <span style={{ fontSize: 40, fontWeight: 600, color: night.sinalClaro }}>{timeSkip.label}</span>
      </div>
    </Layer>
  );
}

function Approved({ f }: { f: number }) {
  const a = at(approved.at);
  const b = at(approved.until);
  const p = Math.min(pop(f, a, 12), 1 - ramp(f, b, b + 10));
  if (p <= 0.01) return null;
  return (
    <div style={{ position: "absolute", left: 0, width: CHAT_W, top: BAR + 260, display: "flex", justifyContent: "center", opacity: Math.min(1, p) }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 18,
          padding: "22px 34px",
          borderRadius: 22,
          background: "#fff",
          boxShadow: "0 30px 70px -20px rgba(18,26,43,0.5)",
          transform: `scale(${0.7 + 0.3 * p})`,
        }}
      >
        <span style={{ width: 60, height: 60, borderRadius: 30, background: day.ok, display: "grid", placeItems: "center" }}>
          <Check size={34} color="#fff" width={2.2} />
        </span>
        <span style={{ display: "grid" }}>
          <span style={{ fontSize: 32, fontWeight: 700 }}>Pagamento aprovado</span>
          <span style={{ fontFamily: mono, fontSize: 24, color: day.chumbo }}>{store.price} no Pix</span>
        </span>
      </div>
    </div>
  );
}

export function Demo() {
  const f = useCurrentFrame();
  const shownChat = chatAt.filter((m) => f >= m.f - 2);
  const shownLog = logAt.filter((e) => f >= e.f - 2);
  const latest = [...shownChat.map((m) => ({ f: m.f, t: m.time })), ...shownLog.filter((e) => e.time).map((e) => ({ f: e.f, t: e.time }))].sort((a, b) => a.f - b.f).pop();
  const skip = at(timeSkip.at);
  const clock = latest ? (f > skip && f < skip + 36 ? "" : latest.t) : "22:40";
  const fade = (n: number) => `linear-gradient(to bottom, transparent 0, black ${n}px)`;

  return (
    <Layer style={{ fontFamily: sans, color: day.tinta }}>
      <div
        style={{
          position: "absolute",
          left: WIN.x,
          top: WIN.y,
          width: WIN.w,
          height: WIN.h,
          background: day.superficie,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 40px 100px -40px rgba(0,0,0,0.8)",
        }}
      >
        {/* barra da janela */}
        <div style={{ height: BAR, display: "flex", alignItems: "center", gap: 18, padding: "0 28px", borderBottom: `1px solid ${day.linha}` }}>
          <span style={{ padding: "4px 12px", borderRadius: 8, background: day.escuro, color: "#fff", fontSize: 20, fontWeight: 650 }}>Exemplo</span>
          <span style={{ fontSize: 24, fontWeight: 650 }}>{store.name}</span>
          <span style={{ marginLeft: "auto", fontSize: 21, fontWeight: 600, color: day.chumbo }}>{store.notice}</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: `${CHAT_W}px 1fr`, height: WIN.h - BAR }}>
          {/* conversa */}
          <div style={{ background: day.painel, display: "grid", gridTemplateRows: "auto 1fr", minHeight: 0, borderRight: `1px solid ${day.linha}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 28px", borderBottom: `1px solid ${day.linha}` }}>
              <span style={{ width: 52, height: 52, borderRadius: 26, background: day.superficie, border: `1.5px solid ${day.linha}`, display: "grid", placeItems: "center", fontWeight: 650, fontSize: 24 }}>C</span>
              <span style={{ display: "grid", lineHeight: 1.2 }}>
                <span style={{ fontSize: 25, fontWeight: 650 }}>{store.customer}</span>
                <span style={{ fontSize: 18, color: day.chumbo }}>WhatsApp</span>
              </span>
              <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: 24, color: day.chumbo }}>{clock}</span>
            </div>
            <div style={{ minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 28px 24px", maskImage: fade(80) }}>
              {shownChat.map((m) => (
                <Bubble key={m.cue.seg + m.cue.word + (m.cue.nth ?? 0)} m={m} f={f} />
              ))}
            </div>
          </div>

          {/* por baixo */}
          <div style={{ display: "grid", gridTemplateRows: `${HUB_H}px auto 1fr`, minHeight: 0 }}>
            <Hub f={f} />
            <div style={{ padding: "22px 40px 6px", fontSize: 24, fontWeight: 650 }}>O que o sistema fez</div>
            <div style={{ minHeight: 0, overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 40px 18px", maskImage: fade(60) }}>
              {shownLog.map((e) => (
                <Event key={e.system + e.cue.seg + e.cue.word} e={e} f={f} />
              ))}
            </div>
          </div>
        </div>

        <ScriptCard f={f} />
        <Checkout f={f} />
        <Approved f={f} />
        <TimeSkip f={f} />
      </div>
    </Layer>
  );
}
