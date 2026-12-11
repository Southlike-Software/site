const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Texto pronto para set:html, sem deixar "e-commerce" quebrar no hífen
 * ("e-" numa linha, "commerce" na outra).
 */
export function tidy(text: string): string {
  return escapeHtml(text).replace(/\b([Ee])-commerce\b/g, '<span class="nw">$1-commerce</span>');
}
