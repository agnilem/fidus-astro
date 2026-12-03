import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per CMS item (frontmatter only), converted from the Framer CMS by tools/cms2md.py.

const matters = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/matters' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    slug: z.string(),
    number: z.string(),
    category: z.string(),
    sector: z.string(),
    year: z.string(),
    result_value: z.string(),
    result_label: z.string(),
    outcome: z.string(),
    cover: z.string(),
    cover_alt: z.string(),
    headline_start: z.string(),
    headline_end: z.string(),
    client: z.string(),
    duration_days: z.string(),
    team_summary: z.string(),
    the_situation: z.string(),
    what_we_did: z.string(),
    the_outcome: z.string(),
    metric_1_value: z.string(),
    metric_1_label: z.string(),
    metric_2_value: z.string(),
    metric_2_label: z.string(),
    metric_3_value: z.string(),
    metric_3_label: z.string(),
    metric_4_value: z.string(),
    metric_4_label: z.string(),
    step_1_day: z.string(),
    step_1_title: z.string(),
    step_1_text: z.string(),
    step_2_day: z.string(),
    step_2_title: z.string(),
    step_2_text: z.string(),
    step_3_day: z.string(),
    step_3_title: z.string(),
    step_3_text: z.string(),
    step_4_day: z.string(),
    step_4_title: z.string(),
    step_4_text: z.string(),
    quote: z.string(),
    quote_name: z.string(),
    quote_role: z.string(),
    quote_initials: z.string(),
    /** Lawyer slugs. */
    matter_team: z.array(z.string()),
  }),
});

const lawyers = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lawyers' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    slug: z.string(),
    role: z.string(),
    photo: z.string(),
    photo_alt: z.string(),
  }),
});

const insights = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/insights' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    slug: z.string(),
    category: z.string(),
    read_time: z.string(),
    excerpt: z.string(),
    cover: z.string(),
    cover_alt: z.string(),
    author: z.string(),
    date: z.string(),
    featured: z.boolean(),
    lead: z.string(),
    /** Lawyer slug. */
    author_profile: z.string(),
    section_1_title: z.string(),
    section_1_text: z.string(),
    section_2_title: z.string(),
    section_2_text: z.string(),
    section_3_title: z.string(),
    section_3_text: z.string(),
    section_4_title: z.string(),
    section_4_text: z.string(),
    section_5_title: z.string(),
    section_5_text: z.string(),
    pull_quote: z.string(),
  }),
});

export const collections = { matters, lawyers, insights };
