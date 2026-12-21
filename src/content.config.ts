import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.string();
const list = z.array(text).default([]);

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/research' }),
  schema: z.object({
    number: text, key: text, title: text, short: text,
    stage: z.enum(['completed', 'ongoing', 'proposed']),
    figure: z.enum(['mobilization', 'spatial', 'learning', 'twin']),
    figure_caption: text,
    questions: list, approaches: list, completed: list, ongoing: list, proposed: list,
    significance: text,
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: z.object({
    title: text, category: text, status: text, year: z.number(),
    featured: z.boolean().default(false), order: z.number().default(99),
    tagline: text, application: text, contribution: text, languages: list,
    license: text.default(''), repository: text.default(''), documentation: text.default(''),
    paper: text.default(''), accession: text.default(''), note: text.default(''),
  }),
});

const prose = defineCollection({
  loader: glob({ pattern: ['profile/bio.md', 'teaching/philosophy.md'], base: './content' }),
});

export const collections = { research, projects, prose };
