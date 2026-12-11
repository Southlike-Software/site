/** Quebra um título em frases ("A. B. C." → ["A.", "B.", "C."]) para compor uma por linha. */
export function sentences(text: string): string[] {
  return text.split(/(?<=[.?!])\s+/).filter(Boolean);
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("pt-BR", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}
