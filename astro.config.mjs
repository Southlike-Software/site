// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

import vercel from '@astrojs/vercel';

import sitemap from '@astrojs/sitemap';

import mdx from '@astrojs/mdx';

import { readdirSync, readFileSync } from 'node:fs';

// lastmod do sitemap só para posts do blog, a partir do frontmatter
// (updatedDate ou pubDate). Páginas fixas ficam sem: data de build não é
// data de mudança de conteúdo.
const blogDir = new URL('./src/data/blog/', import.meta.url);
const blogLastmod = Object.fromEntries(
  readdirSync(blogDir)
    .filter((file) => file.endsWith('.mdx'))
    .map((file) => {
      const text = readFileSync(new URL(file, blogDir), 'utf8');
      /** @param {string} key */
      const date = (key) => text.match(new RegExp(`^${key}:\\s*"?([0-9-]+)`, 'm'))?.[1];
      return [file.replace(/\.mdx$/, ''), date('updatedDate') ?? date('pubDate')];
    })
);

// https://astro.build/config
// Redirects (www → apex, páginas e posts aposentados) ficam no vercel.json.
export default defineConfig({
  output: 'static',
  // URLs sem barra no fim, iguais aos links internos: canonical, sitemap e
  // og:url apontam para o mesmo endereço, e /pagina/ redireciona para /pagina.
  trailingSlash: 'never',
  // O CSS (~8 KB comprimido) vai dentro do HTML: sem pedido bloqueando a
  // primeira pintura.
  build: {
    inlineStylesheets: 'always',
  },
  vite: {
    plugins: [tailwindcss()]
  },
  site: 'https://southlikesoftware.com',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  integrations: [
    mdx(),
    sitemap({
      // Etapas 2 a 4 do funil são noindex: só a página do vídeo entra.
      filter: (page) => !page.includes('/obrigado') && !page.includes('/demonstracao/'),
      serialize(item) {
        const slug = item.url.match(/\/blog\/([^/]+)$/)?.[1];
        if (slug && blogLastmod[slug]) item.lastmod = new Date(blogLastmod[slug]).toISOString();
        return item;
      }
    })
  ]
});
