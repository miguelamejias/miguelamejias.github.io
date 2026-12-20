import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'es']),
    translationKey: z.string(),
    category: z.string(),
    ref_id: z.string(),
    featured: z.boolean().default(false),
    cover_svg: z.enum(['edge-ai', 'misalignment', 'scaling', 'architecture']).default('architecture'),
    cover_image: z.string().optional(),
  }),
});

export const collections = { blog };
