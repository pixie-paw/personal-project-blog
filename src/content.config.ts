import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { outcomeCodes } from './data/outcomes';
import { phaseIds, kinds } from './data/phases';

const log = defineCollection({
  // Files starting with _ (like _template.md) are ignored.
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/log' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    week: z.number().int().min(0),
    date: z.coerce.date().optional(),
    phase: z.enum(phaseIds),
    kind: z.enum(kinds),
    outcomes: z.array(z.enum(outcomeCodes)).min(1),
    placeholder: z.boolean().default(false),
  }),
});

export const collections = { log };
