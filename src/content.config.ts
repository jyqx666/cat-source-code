import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['code', 'humor', 'research']),
    tags: z.array(z.string()).default([]),
    summary: z.string().optional(),
    author: z.string().default('匿名铲屎官'),
    date: z.coerce.date(),
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { cards };
