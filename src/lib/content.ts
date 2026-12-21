// Reads and checks the YAML files in /content. If something is missing or
// misspelled, the build stops with a message naming the file and the entry.
import { load } from 'js-yaml';
import { z } from 'astro/zod';
import profileRaw from '../../content/profile/profile.yaml?raw';
import pubsRaw from '../../content/publications/publications.yaml?raw';
import newsRaw from '../../content/news/news.yaml?raw';
import teachingRaw from '../../content/teaching/teaching.yaml?raw';
import cvRaw from '../../content/cv/cv.yaml?raw';

function read<T extends z.ZodType>(file: string, raw: string, schema: T): z.infer<T> {
  let data: any;
  try { data = load(raw); } catch (e) {
    throw new Error(`\n\n✖ content/${file} is not valid YAML. Check indentation and quotes.\n${(e as Error).message}\n`);
  }
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const lines = result.error.issues.map((i) => {
    const [first, ...rest] = i.path;
    const entry = typeof first === 'number' ? data[first] : undefined;
    const where = entry ? `entry ${first + 1} (${entry.id ?? entry.date ?? 'no id'})` : String(first ?? '');
    return `  • ${where} ${rest.join('.')}: ${i.message}`;
  });
  throw new Error(`\n\n✖ Please fix content/${file}:\n${lines.join('\n')}\n`);
}

const text = z.string();
const opt = text.default('');
const url = z.union([z.literal(''), z.url()]).default('');
const item = z.object({ title: text, place: opt, dates: opt, text: opt, description: opt });
const items = z.array(item).nullish().transform((v) => v ?? []);

export const profile = read('profile/profile.yaml', profileRaw, z.object({
  name: text, degree: text, role: text, department: text, institution: text, location: text,
  institution_url: url, email: z.email(), identity: z.array(text), mission: text, description: text,
  links: z.object({ google_scholar: url, orcid: url, github: url, linkedin: url, researchgate: url, institutional_profile: url }),
  knows_about: z.array(text),
  collaboration: z.object({ intro: text, interests: z.array(text) }),
  cv_pdf_automatic: z.boolean(),
}));

export const TYPES = {
  journal: 'Journal articles',
  review: 'Review articles',
  conference: 'Conference proceedings',
  abstract: 'Meeting abstracts',
  chapter: 'Book chapters',
  preprint: 'Preprints',
} as const;
export const TYPE_LABEL = {
  journal: 'Journal article', review: 'Review', conference: 'Conference paper',
  abstract: 'Meeting abstract', chapter: 'Book chapter', preprint: 'Preprint',
} as const;
export type PubType = keyof typeof TYPES;

const pubSchema = z.object({
  id: text, type: z.enum(Object.keys(TYPES) as [PubType, ...PubType[]]), note: opt, title: text,
  authors: z.array(text).min(1), equal: z.array(text).default([]), corresponding: z.array(text).default([]),
  venue: text, publisher: opt, year: z.number().int(), month: z.number().int().min(1).max(12).default(1),
  volume: opt, issue: opt, pages: opt, doi: opt, pmid: opt, pmcid: opt,
  code: url, data: url, preprint: url, published_as: opt,
  themes: z.array(z.enum(['stem-cells', 'single-cell-spatial', 'transplant-outcomes', 'digital-twins'])).default([]),
  featured: z.boolean().default(false), summary: opt, abstract: opt,
}).superRefine((p, ctx) => {
  for (const field of ['equal', 'corresponding'] as const)
    for (const n of p[field]) if (!p.authors.includes(n))
      ctx.addIssue({ code: 'custom', path: [field], message: `"${n}" is not in the author list` });
});
export type Pub = z.infer<typeof pubSchema>;

export const publications: Pub[] = read('publications/publications.yaml', pubsRaw, z.array(pubSchema))
  .sort((a, b) => b.year - a.year || b.month - a.month);

const NEWS_TYPES = { publication: 'Publication', presentation: 'Presentation', milestone: 'Milestone', talk: 'Talk', award: 'Award', software: 'Software', position: 'Position' } as const;
export const news = read('news/news.yaml', newsRaw, z.array(z.object({
  date: text.regex(/^\d{4}(-\d{2}){0,2}$/, 'use "YYYY-MM-DD", "YYYY-MM" or "YYYY", in quotes'),
  type: z.enum(Object.keys(NEWS_TYPES) as [keyof typeof NEWS_TYPES, ...(keyof typeof NEWS_TYPES)[]]),
  text, link: url,
}))).map((n) => ({ ...n, label: NEWS_TYPES[n.type] })).sort((a, b) => b.date.localeCompare(a.date));

const proposed = z.array(z.object({ title: text, level: opt, description: opt })).nullish().transform((v) => v ?? []);
export const teaching = read('teaching/teaching.yaml', teachingRaw, z.object({
  appointments: items, courses: items, guest_lectures: items, workshops: items, mentoring: items, resources: items, proposed_courses: proposed,
}));

export const cv = read('cv/cv.yaml', cvRaw, z.object({
  last_updated: text, education: items, appointments: items, research: items, funding: items, honors: items,
  invited_talks: items, presentations: items, mentoring: items, service: items, outreach: items, memberships: items, expertise: items,
}));

// ── helpers ────────────────────────────────────────────────
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const inline = (s: string) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export function formatDate(d: string) {
  const [y, m, day] = d.split('-');
  return m ? `${MONTHS[+m - 1]}${day ? ` ${+day},` : ''} ${y}` : y;
}

export function citation(p: Pub) {
  if (p.type === 'chapter') return [p.publisher, p.pages && `pp. ${p.pages}`].filter(Boolean).join(', ');
  const vol = p.volume + (p.issue ? `(${p.issue})` : '');
  return [vol, p.pages].filter(Boolean).join(': ');
}

export function bibtex(p: Pub) {
  const kind = { journal: 'article', review: 'article', abstract: 'article', preprint: 'misc', conference: 'inproceedings', chapter: 'incollection' }[p.type];
  const venue = { article: 'journal', misc: 'howpublished', inproceedings: 'booktitle', incollection: 'booktitle' }[kind];
  const author = p.authors.map((a) => { const w = a.split(' '); return w.length > 1 ? `${lastName(a)}, ${firstNames(a)}` : `{${a}}`; }).join(' and ');
  const rows: [string, string | number][] = [
    ['title', `{${p.title}}`], ['author', author], [venue!, p.venue], ['publisher', p.publisher], ['year', p.year],
    ['volume', p.volume], ['number', p.issue], ['pages', p.pages.replace('–', '--')], ['doi', p.doi], ['pmid', p.pmid],
  ];
  return `@${kind}{${p.id},\n${rows.filter(([, v]) => v).map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}
function splitName(a: string): [string, string] {
  const w = a.split(' ');
  // Keep surname particles such as "El Rayes" together.
  const n = /^(El|Al|De|Van|Von)$/i.test(w[w.length - 2] ?? '') && w.length > 2 ? 2 : 1;
  return [w.slice(0, -n).join(' '), w.slice(-n).join(' ')];
}
const lastName = (a: string) => splitName(a)[1];
const firstNames = (a: string) => splitName(a)[0];
