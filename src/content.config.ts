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
    // posts de um posicionamento aposentado: saem do destaque e ganham aviso de arquivo
    archived: z.boolean().default(false),
  }),
});

export const collections = { blog };
