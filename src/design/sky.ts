/**
 * Escala de céus. As seções noturnas andam de NIGHT[start] até a hora azul
 * (k05); depois vem a faixa do amanhecer e as seções claras (l06, l07).
 * As cores estão em src/styles/global.css como --k19 … --l07.
 */
export const NIGHT = ["k19", "k21", "k23", "k00", "k02", "k03", "k04", "k05"] as const;
export type Stop = (typeof NIGHT)[number] | "l06" | "l07";

export interface Step {
  from: Stop;
  to: Stop;
}

/**
 * Distribui `count` seções noturnas entre NIGHT[start] e k05.
 * A primeira começa chapada (é o chão abaixo do horizonte do hero).
 */
export function skyPath(start: number, count: number): Step[] {
  const last = NIGHT.length - 1;
  const first = Math.min(start + 1, last);
  const steps: Step[] = [];
  let prev: Stop = NIGHT[first];
  for (let i = 0; i < count; i++) {
    const idx = count === 1 ? last : Math.round(first + ((last - first) * i) / (count - 1));
    const to = NIGHT[idx];
    steps.push({ from: i === 0 ? to : prev, to });
    prev = to;
  }
  return steps;
}

/** "22:41" → minutos desde 00:00. */
export function toMinutes(time: string): number {
  const [h, m] = time.split(":").map(Number);
  return h * 60 + m;
}
