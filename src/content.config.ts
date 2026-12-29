import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      tint: z.enum(['split', 'hackathon', 'dashboard']),
      stack: z.array(z.string()).default([]),
      liveUrl: z.url().optional(),
      codeUrl: z.url().optional(),
      demoNote: z.string().optional(),
      cover: z
        .object({
          src: image(),
          alt: z.string(),
        })
        .optional(),
      screenshots: z
        .array(
          z.object({
            src: image(),
            alt: z.string(),
            caption: z.string().optional(),
          })
        )
        .default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
