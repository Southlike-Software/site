import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { CAL_URL, CNPJ, EMAIL, LOCATION_LABEL, SITE_NAME, SITE_URL } from "../config/site";
import { entity } from "../content/entity";
import { home } from "../content/home";
import { niches } from "../content/niches";
import { blog, servicos, sobre } from "../content/pages";
import type { FaqItem } from "../content/types";
import { packagesNote, steps, terms } from "../content/ui";
import { plain } from "../lib/rich";
import { pageUrl } from "../lib/schema";

/**
 * /llms.txt (https://llmstxt.org): o site em Markdown, para assistentes de IA
 * lerem sem precisar renderizar a página. Gerado da mesma copy do site, então
 * não desatualiza sozinho.
 */

const faqBlock = (items: FaqItem[]) => items.map((item) => `- **${item.q}** ${plain(item.a)}`).join("\n");

export const GET: APIRoute = async () => {
  const posts = (await getCollection("blog"))
    .filter((post) => !post.data.draft && !post.data.archived)
    .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

  const body = `# ${SITE_NAME}

> ${entity.description} ${entity.audience}

- Site: ${SITE_URL}/
- Fundador: ${entity.founder.name}. ${entity.founder.description}
- CNPJ: ${CNPJ}
- Local: ${LOCATION_LABEL}
- Contato: ${EMAIL} · agenda: ${CAL_URL}
- Idioma: português (Brasil)

## Soluções

${niches
  .map(
    (n) => `### ${n.name}: ${n.service}

${pageUrl(`/${n.slug}`)}

${n.seo.description.replace(/ Conversa gratuita de 30 minutos\.$/, "")}

Pacotes:
${n.packages.map((p) => `- **${p.name}**: ${p.text}`).join("\n")}

Integrações: ${n.integrations.tools.join(", ")}.

Cronograma típico:
${n.timeline.map((t) => `- ${t.when}: ${t.text}`).join("\n")}

Perguntas frequentes:
${faqBlock(n.faq)}`,
  )
  .join("\n\n")}

## Como funciona

${steps.map((s, i) => `${i + 1}. **${s.title}**: ${s.text}`).join("\n")}

## Como cobramos e o que garantimos

${terms.map((t) => `- **${t.title}**: ${t.text}`).join("\n")}

${packagesNote} ${servicos.includes}

## Perguntas frequentes

${faqBlock(home.faq)}

## Sobre

${sobre.paragraphs.join("\n\n")}

${sobre.principles.map((p) => `- **${p.title}**: ${p.text}`).join("\n")}

## Páginas

- [Início](${SITE_URL}/): ${home.seo.description}
- [Serviços](${pageUrl("/servicos")}): ${servicos.seo.description}
- [Sobre](${pageUrl("/sobre")}): ${sobre.seo.description}
- [Blog](${pageUrl("/blog")}): ${blog.seo.description}
${posts.map((p) => `- [${p.data.title}](${pageUrl(`/blog/${p.id}`)}): ${p.data.description}`).join("\n")}

## Optional

- [Política de Privacidade](${pageUrl("/politica-de-privacidade")}): como a Southlike trata dados pessoais, conforme a LGPD.
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
