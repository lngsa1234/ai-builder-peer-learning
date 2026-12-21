import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// A hands-on step. It can carry a copyable prompt for a coding agent.
const step = z.object({
  title: z.string(),
  description: z.string().optional(),
  prompt: z.string().optional(),
  examples: z.array(z.string()).default([]), // things to try or ask
});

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
    // Subpages live in a folder named after their parent note (mini-muse/routing.md).
    order: z.number().default(99), // position among the parent's subpages
    steps: z.array(step).default([]), // shown as "Build it yourself" after the text
    stepsFrom: z.string().optional(), // show Week 1 of this course's steps instead, so they stay in sync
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
    order: z.number().default(99), // position in menus and the Courses page
    // The project learners build on, shown as a card above the weeks
    repo: z.object({ title: z.string(), description: z.string().optional(), url: z.string().url() }).optional(),
    weeks: z
      .array(
        z.object({
          title: z.string(), // e.g. "Week 1: Learn the concepts"
          kind: z.enum(['week', 'final']).default('week'), // 'final' = final assignment card
          tasks: z.array(z.string()).default([]), // assignment steps
          goal: z.string().optional(),
          // Hands-on steps, in order
          stepsIntro: z.string().optional(),
          steps: z.array(step).default([]),
          video: z.object({ title: z.string(), url: z.string().url(), source: z.string().optional() }).optional(),
          // Extra videos for the week (YouTube links are embedded)
          videos: z.array(z.object({ title: z.string(), url: z.string().url(), source: z.string().optional() })).default([]),
          learn: z.array(z.string()).default([]), // "What you'll learn"
          lessons: z
            .array(z.object({ title: z.string(), url: z.string().url(), length: z.string().optional() }))
            .default([]),
          useCases: z
            .array(
              z.object({
                title: z.string(),
                description: z.string(),
                source: z.string().optional(),
                url: z.string().url().optional(),
              }),
            )
            .default([]),
        }),
      )
      .default([]),
  }),
});

const roles = defineCollection({
  loader: glob({ base: './src/content/roles', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    short: z.string(), // short label, e.g. "AI PM"
    order: z.number().default(0),
    summary: z.string(),
    day: z.array(z.string()).default([]), // what the job looks like day to day
    skills: z.array(z.object({ area: z.string(), items: z.array(z.string()) })).default([]),
    courses: z.array(z.string()).default([]), // course ids on this site
    sources: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { notes, courses, roles };
