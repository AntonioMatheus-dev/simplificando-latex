import { defineCollection, z } from 'astro:content';

const tutoriaisCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    author: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    difficulty: z.enum(['Iniciante', 'Intermediário', 'Avançado']).optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const roteirosCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    author: z.string().optional(),
    pubDate: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).optional(),
  }),
});

const exemplosCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string().optional(),
    code: z.string().optional(),
    language: z.string().optional(),
  }),
});

const templatesCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    category: z.string().optional(),
    downloadUrl: z.string().optional(),
  }),
});

export const collections = {
  tutoriais: tutoriaisCollection,
  roteiros: roteirosCollection,
  exemplos: exemplosCollection,
  templates: templatesCollection,
};
