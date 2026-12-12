import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Text about me: the home intro, the About opener and the About bio (the Markdown body).
const profile = defineCollection({
  loader: glob({ base: './src/content', pattern: 'profile.md' }),
  schema: z.object({
    homeIntro: z.string(),
    aboutIntro: z.string(),
    // A path under public/ (e.g. /resume.pdf) or a full URL. Omit to hide the link.
    resumeUrl: z.string().optional(),
  }),
});

// One file per role. Files starting with "_" (the template) are not built.
const experience = defineCollection({
  loader: glob({ base: './src/content/experience', pattern: '[!_]*.md' }),
  schema: z.object({
    company: z.string(),
    role: z.string(),
    // YYYY-MM
    start: z.string().regex(/^\d{4}-\d{2}$/),
    // YYYY-MM, or omit for a current role.
    end: z.string().regex(/^\d{4}-\d{2}$/).optional(),
    location: z.string().optional(),
    summary: z.string(),
    tech: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { profile, experience };
