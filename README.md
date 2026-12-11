# Southlike Software — site

Site de marketing em pt-BR da Southlike Software: automação com IA para quem já vende pela internet (clínicas, e-commerce, agências e produtos digitais). Astro 5 + Tailwind CSS 4, deploy na Vercel, leads no Convex.

## Comandos

| Comando         | Ação                                       |
| :-------------- | :----------------------------------------- |
| `bun install`   | Instala dependências                       |
| `bun run dev`   | Servidor em `http://localhost:4321`        |
| `bun run check` | Typecheck (`astro check`)                  |
| `bun run build` | Build de produção em `./dist/`             |

## Onde mexer

- **Texto:** `src/content/` (home, um arquivo por nicho, formulários, política de privacidade).
- **WhatsApp, Cal.com, CNPJ, navegação, preço:** `src/config/site.ts`.
- **Formulário de lead:** `src/components/forms/LeadForm.astro` → `POST /api/lead` → Convex.
- **Redirects (www → apex, páginas aposentadas):** `vercel.json`.

## Variáveis de ambiente

```
CONVEX_URL=https://<deployment>.convex.cloud
LEADS_INGEST_SECRET=...        # igual à env de mesmo nome no deployment do Convex
PUBLIC_WHATSAPP_NUMBER=55...   # opcional; sobrepõe o número em src/config/site.ts
PUBLIC_CAL_URL=https://cal.com/southlike   # opcional
```
