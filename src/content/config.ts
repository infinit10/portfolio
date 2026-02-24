import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    tech: z.array(z.string()),
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    featured: z.boolean().default(false),
    cover: z.string(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional()
  })
});

export const collections = {
  projects: projectsCollection
};
