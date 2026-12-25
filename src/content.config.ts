import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { locales } from './i18n/config';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const httpsUrl = z.url({ protocol: /^https$/ });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: z.object({
    locale: z.enum(locales),
    translationKey: slug,
    slug,
    title: z.string().min(1),
    area: z.string().min(1),
    summary: z.string().min(1),
    technologies: z.array(z.string().min(1)).min(1),
    repository: httpsUrl.optional(),
    status: z.literal('in-development').optional(),
    order: z.number().int().nonnegative(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
    figure: z.object({
      title: z.string().min(1),
      caption: z.string().min(1),
      source: httpsUrl,
      format: z.enum(['decimal', 'percent']),
      values: z.array(z.object({
        label: z.string().min(1),
        value: z.number().min(0).max(1),
      })).min(1),
    }).optional(),
  }),
});

const articles = defineCollection({
  loader: glob({ base: './src/content/articles', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    locale: z.enum(locales),
    translationKey: slug,
    slug,
    title: z.string().min(1),
    summary: z.string().min(1),
    category: z.string().min(1).optional(),
    publishedAt: z.iso.date().optional(),
    draft: z.boolean().default(true),
  }).refine(({ draft, publishedAt }) => draft || publishedAt !== undefined, {
    path: ['publishedAt'],
    message: 'Artigos publicados precisam de uma data no formato AAAA-MM-DD.',
  }),
});

export const collections = { projects, articles };
