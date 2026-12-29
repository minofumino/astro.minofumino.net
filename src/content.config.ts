import { defineCollection } from 'astro:content';
import {glob } from 'astro/loaders';
import { z } from 'zod';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()),
    description: z.string(),
    draft: z.boolean().optional(),
  }),
});

export const collections = {
  posts: postsCollection,
};