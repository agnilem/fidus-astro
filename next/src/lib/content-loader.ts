import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import matter from 'gray-matter';

/**
 * Hand-written. The Next counterpart of the loaders in astro/src/lib/content.ts:
 * reads the same Markdown files (src/content/{matters,lawyers,insights}/*.md)
 * and returns the same shape as Astro's content collection entries ({ id, data }).
 */
export interface MatterData {
  order: number;
  title: string;
  slug: string;
  number: string;
  category: string;
  sector: string;
  year: string;
  result_value: string;
  result_label: string;
  outcome: string;
  cover: string;
  cover_alt: string;
  headline_start: string;
  headline_end: string;
  client: string;
  duration_days: string;
  team_summary: string;
  the_situation: string;
  what_we_did: string;
  the_outcome: string;
  metric_1_value: string;
  metric_1_label: string;
  metric_2_value: string;
  metric_2_label: string;
  metric_3_value: string;
  metric_3_label: string;
  metric_4_value: string;
  metric_4_label: string;
  step_1_day: string;
  step_1_title: string;
  step_1_text: string;
  step_2_day: string;
  step_2_title: string;
  step_2_text: string;
  step_3_day: string;
  step_3_title: string;
  step_3_text: string;
  step_4_day: string;
  step_4_title: string;
  step_4_text: string;
  quote: string;
  quote_name: string;
  quote_role: string;
  quote_initials: string;
  matter_team: string[];
}
export interface Matter { id: string; data: MatterData }

export interface LawyerData {
  order: number;
  name: string;
  slug: string;
  role: string;
  photo: string;
  photo_alt: string;
}
export interface Lawyer { id: string; data: LawyerData }

export interface InsightData {
  order: number;
  title: string;
  slug: string;
  category: string;
  read_time: string;
  excerpt: string;
  cover: string;
  cover_alt: string;
  author: string;
  date: string;
  featured: boolean;
  lead: string;
  author_profile: string;
  section_1_title: string;
  section_1_text: string;
  section_2_title: string;
  section_2_text: string;
  section_3_title: string;
  section_3_text: string;
  section_4_title: string;
  section_4_text: string;
  section_5_title: string;
  section_5_text: string;
  pull_quote: string;
}
export interface Insight { id: string; data: InsightData }

function load<T extends { order: number }>(dir: string): { id: string; data: T }[] {
  const DIR = join(process.cwd(), 'src', 'content', dir);
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => ({ id: f.replace(/\.md$/, ''), data: matter(readFileSync(join(DIR, f), 'utf8')).data as T }))
    .sort((a, b) => a.data.order - b.data.order);
}

export async function getMatters(): Promise<Matter[]> { return load<MatterData>('matters'); }
export async function getLawyers(): Promise<Lawyer[]> { return load<LawyerData>('lawyers'); }
export async function getInsights(): Promise<Insight[]> { return load<InsightData>('insights'); }
