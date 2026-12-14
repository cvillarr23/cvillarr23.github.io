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
    // Degrees, newest first. Years are YYYY.
    education: z
      .array(
        z.object({
          degree: z.string(),
          school: z.string(),
          start: z.string().regex(/^\d{4}$/).optional(),
          end: z.string().regex(/^\d{4}$/).optional(),
        }),
      )
      .default([]),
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
    // Optional one-line context; the highlights go in the Markdown body as bullets.
    summary: z.string().optional(),
    tech: z.array(z.string()).default([]),
    links: z.array(z.object({ label: z.string(), url: z.string().url() })).default([]),
    // A path on this site, e.g. /experience/legalzoom. Shown as "Read the case study".
    caseStudy: z.string().startsWith('/').optional(),
  }),
});

// One file per case study, rendered at /experience/<file name>.
const caseStudies = defineCollection({
  loader: glob({ base: './src/content/case-studies', pattern: '*.md' }),
  schema: z.object({
    title: z.string(),
    company: z.string(),
    intro: z.string(),
    // Meta description for search results, about 150 characters. Defaults to intro.
    description: z.string().optional(),
    // date is YYYY-MM
    timeline: z.array(
      z.object({ date: z.string().regex(/^\d{4}-\d{2}$/), role: z.string(), note: z.string() }),
    ),
    projects: z.array(
      z.object({
        id: z.string(),
        title: z.string(),
        problem: z.string(),
        did: z.string(),
        result: z.string(),
        tech: z.array(z.string()),
      }),
    ),
    skills: z.array(z.object({ group: z.string(), items: z.array(z.string()) })),
  }),
});

export const collections = { profile, experience, caseStudies };
