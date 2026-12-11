import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const notes = defineCollection({
  loader: glob({ base: './src/content/notes', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    course: z.string().optional(), // id of a course in src/content/courses
  }),
});

const courses = defineCollection({
  loader: glob({ base: './src/content/courses', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    url: z.string().url(), // the course's own page (video, site, etc.)
    source: z.string().optional(), // e.g. "YouTube"
    started: z.coerce.date().optional(),
    status: z.enum(['planned', 'in-progress', 'done']).default('in-progress'),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    learn: z.array(z.string()).default([]), // "What you'll learn" bullets
    lessons: z
      .array(z.object({ title: z.string(), url: z.string().url(), length: z.string().optional() }))
      .default([]),
    useCases: z
      .array(
        z.object({
          title: z.string(),
          description: z.string(),
          source: z.string().optional(), // who/where it comes from
          url: z.string().url().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { notes, courses };
