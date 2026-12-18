import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(120).max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['Getting Started', 'How-To', 'Trades', 'Professional Services', 'Retail & Hospitality', 'Costs & ROI', 'Privacy & Compliance', 'Workforce', 'Tools', 'Local Business']),
    primaryKeyword: z.string(),
    // The service page this post funnels readers to. Must be a real route.
    serviceLink: z.string().startsWith('/'),
    serviceLabel: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
