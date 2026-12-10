import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts: one Markdown file per post in src/content/blog/
const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['writeup', 'notes']),
    tags: z.array(z.string()).default([]),
    event: z.string().optional(), // e.g. "GEMASTIK 19" (for writeups)
    draft: z.boolean().default(false), // true = only visible in `npm run dev`
  }),
});

// Projects: one Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    kind: z.string(), // short label, e.g. "Desktop app"
    summary: z.string(), // one or two sentences, shown on hover on the home page
    tags: z.array(z.string()).default([]),
    order: z.number().default(99), // lower = higher on the list
    year: z.number().optional(),
    image: z.string().optional(), // screenshot path in public/, e.g. '/projects/si-kedumar.png'
    repo: z.string().url().optional(),
    url: z.string().url().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, projects };
