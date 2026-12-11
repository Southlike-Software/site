const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Texto simples → HTML seguro, sem deixar "e-commerce" quebrar no hífen
 * no fim da linha. Uso: <p set:html={semQuebra(texto)} />
 */
export function semQuebra(text: string): string {
  return escapeHtml(text).replace(/e-commerce/gi, '<span class="nb">$&</span>');
}
