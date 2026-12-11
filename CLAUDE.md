# CLAUDE.md

## comunication
be concise and sacrifice grammar for the sake of concision

## github
only use the github cli `gh` to interface with github

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Portuguese-language (pt-BR) B2B marketing site for **Southlike Software**: AI automation for businesses that already sell online, in four niches (clínicas, e-commerce, agências, produtos digitais). Built with Astro 5 + Tailwind CSS 4, deployed on Vercel.

## Commands

| Command         | Action                                    |
| :-------------- | :---------------------------------------- |
| `bun install`   | Install dependencies                      |
| `bun run dev`   | Dev server at `http://localhost:4321`      |
| `bun run build` | Production build to `./dist/`             |
| `bun run preview`| Preview production build locally         |
| `bun run check` | Typecheck: `astro check`, then the Convex functions (`tsc -p convex`), which production builds also typecheck |

No lint or test scripts are configured. `astro check` needs TypeScript 6.x (7 is not supported yet).

## Architecture

**Astro SSG/SSR hybrid** — most pages are statically generated; API routes use server-side rendering via the Vercel adapter.

Copy lives in `src/content/` as typed data (home, one file per niche, shared labels in `ui.ts`, forms, legal); site-wide constants (Cal.com URL, CNPJ, nav) in `src/config/site.ts`. Components decide how copy looks, never what it says.

`components/forms/LeadForm.astro` (fields per page from `src/content/forms.ts`, behaviour in `src/scripts/lead-form.ts`) → POST to `/api/lead` → Zod validation → Convex `leads:create` mutation (shared-secret guarded) → `/obrigado`. Works without JS (native POST + 303).

The lead API captures metadata (user-agent, referer, IP, page) alongside form fields (name, company, phone, leadVolume, plus optional segment, tool, pain, projectFor, salesModel, message). On Vercel **preview** deployments it validates but does not write to Convex.

**Funil da demonstração** (`/demonstracao` → `/demonstracao/diagnostico` → `/demonstracao/agendar` → `/demonstracao/confirmado`): VSL com vídeo carregado só no clique (`components/funnel/VslPlayer.astro`), formulário `funil` (mesmo `/api/lead`, redireciona para a agenda), agenda do Cal.com embutida e carregada no clique (`components/funnel/Booking.astro`). Copy em `src/content/funnel.ts`; eventos PostHog listados em `src/scripts/funnel.ts`. Layout com `funnel="<etapa>"` troca cabeçalho/rodapé pelos enxutos. Etapas 2–4 são noindex e fora do sitemap.

**Vídeo (VSL)**: projeto Remotion separado em `video/` (deps próprias, fora de `astro check` e do build). Gera `public/vsl/*.mp4`, `src/assets/vsl/poster.jpg` e `src/assets/vsl/meta.json` (duração, capítulos, transcrição). Ver `video/README.md`.

Redirects (www → apex, retired `/automacao-para-imobiliarias` → `/`, deleted imobiliária blog post → `/blog`) live in `vercel.json`.

SEO/GEO: URLs have no trailing slash (`trailingSlash: 'never'`; `/page/` 308s to `/page`), so canonical, `og:url`, sitemap and internal links all match. `components/seo/BaseHead.astro` emits one JSON-LD `@graph` per page (Organization, founder, WebSite, the page, breadcrumbs, plus page nodes from `src/lib/schema.ts`); validate changes at validator.schema.org. Company facts for schema and `/llms.txt` live in `src/content/entity.ts`: facts only, nothing invented. `/llms.txt` (`src/pages/llms.txt.ts`) is generated from the same copy. Blog posts take `updatedDate` only for real content changes; it feeds `dateModified` and the sitemap `lastmod`. Optional `service` (niche slug) links the post to that page's `Service` node (`about`); optional `faq` renders the FAQ block after the post and its `FAQPage` node.

Two themes, light (default) and dark. Colours are role-named tokens at the top of `src/styles/global.css`; the dark block appears twice there (system preference, and explicit choice via `data-theme` on `<html>`) and both copies must match. The header toggle is `components/tech/ThemeToggle.astro`; the choice is stored in `localStorage` (`tema`) and applied before first paint by the inline script in `layouts/Layout.astro`. New colours must pass WCAG AA in both themes.

## Environment Variables

Leads live in **Convex** (team `marcus-filipus`, project `southlike-site`); schema + functions in `convex/`.
`bunx convex dev` writes `CONVEX_DEPLOYMENT`/`CONVEX_URL` to `.env.local`. Also needed (local + Vercel):

```
CONVEX_URL=https://<deployment>.convex.cloud
LEADS_INGEST_SECRET=...   # must match the Convex deployment env var of same name
```

## Conventions

- All user-facing copy is in Portuguese (pt-BR)
- ES modules (`"type": "module"` in package.json)
- Strict TypeScript (`astro/tsconfigs/strict`)
- Zod for runtime validation at API boundaries
- No client-side JS framework — interactive behavior uses vanilla JS in `<script>` tags within Astro components
