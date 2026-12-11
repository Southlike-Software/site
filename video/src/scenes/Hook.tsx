// 22:40. A mensagem chega, a cliente quer comprar, a equipe só vê amanhã.
import { interpolate, useCurrentFrame } from "remotion";
import { cue } from "../timing";
import { day, mono, night, sans } from "../theme";
import { Layer, pop, ramp } from "../components/ui";
import { chat, store } from "../data/demo";

export function Hook() {
  const f = useCurrentFrame();
  const notif = cue("hook", "Alguém", { offset: -0.1 });
  const buy = cue("hook", "comprar");
  const team = cue("hook", "equipe");
  const tomorrow = cue("hook", "amanhã");

  const nP = pop(f, notif);
  const buyP = pop(f, buy);
  const teamP = pop(f, team);
  const ff = ramp(f, tomorrow - 4, tomorrow + 26); // relógio corre para a manhã

  // 22:40 → 09:12, minuto a minuto.
  const minutes = Math.round(interpolate(ff, [0, 1], [22 * 60 + 40, 24 * 60 + 9 * 60 + 12])) % (24 * 60);
  const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
  const mm = String(minutes % 60).padStart(2, "0");
  const colon = ff > 0 && ff < 1 ? 1 : Math.floor(f / 15) % 2 ? 0.35 : 1;
  const waited = ff >= 1;

  return (
    <Layer>
      <div style={{ position: "absolute", left: 170, top: 250, fontFamily: sans, color: night.tinta }}>
        <div style={{ fontSize: 34, color: night.chumbo, fontWeight: 500, marginBottom: 6 }}>{ff < 0.5 ? "Terça-feira" : "Quarta-feira"}</div>
        <div style={{ fontFamily: mono, fontSize: 230, fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {hh}
          <span style={{ opacity: colon }}>:</span>
          {mm}
        </div>
        <div
          style={{
            marginTop: 34,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            fontSize: 32,
            fontWeight: 560,
            color: night.chumbo,
            opacity: teamP,
            transform: `translateY(${(1 - teamP) * 16}px)`,
          }}
        >
          <span style={{ width: 16, height: 16, borderRadius: 8, background: "#66769a" }} />
          {waited ? "Equipe chegou. A mensagem esperou a noite toda." : "Equipe: fora do expediente"}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 170,
          top: 250,
          width: 680,
          opacity: nP,
          transform: `translateY(${(1 - nP) * -60}px) scale(${0.96 + 0.04 * nP})`,
          filter: waited ? "saturate(0.6)" : undefined,
        }}
      >
        <div
          style={{
            background: day.superficie,
            borderRadius: 28,
            padding: "26px 30px",
            fontFamily: sans,
            color: day.tinta,
            boxShadow: "0 30px 80px -30px rgba(0,0,0,0.7)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: day.chumbo, fontWeight: 560 }}>
            <span>WhatsApp</span>
            <span style={{ fontFamily: mono, fontSize: 22 }}>{waited ? "há 10 h" : "agora"}</span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 650, marginTop: 10 }}>{store.customer}</div>
          <div style={{ fontSize: 32, lineHeight: 1.35, marginTop: 4 }}>{chat[0].text}</div>
        </div>
        <div
          style={{
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "12px 20px",
            borderRadius: 999,
            background: waited ? night.superficie : night.sinal,
            color: waited ? night.chumbo : night.sobreSinal,
            fontFamily: sans,
            fontSize: 28,
            fontWeight: 620,
            opacity: buyP,
            transform: `scale(${0.8 + 0.2 * buyP})`,
            transformOrigin: "left center",
          }}
        >
          {waited ? "Ainda sem resposta" : "Quer comprar agora"}
        </div>
      </div>
    </Layer>
  );
}

