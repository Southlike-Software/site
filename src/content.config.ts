import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/data/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // só quando o conteúdo mudou de verdade (não para "parecer novo")
    updatedDate: z.coerce.date().optional(),
    author: z.string().default("Marcus Quirino"),
    tags: z.array(z.string()).default([]),
    category: z.string().default("geral"),
    draft: z.boolean().default(false),
    // serviço do site de que o post trata: vira "about" no BlogPosting (JSON-LD)
    service: z.enum(["clinicas", "ecommerce", "agencias", "produtos-digitais"]).optional(),
    // FAQ visível no fim do post e, igual, no FAQPage do JSON-LD. Resposta aceita **negrito** e [link](alvo).
    faq: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
  }),
});

export const collections = { blog };
