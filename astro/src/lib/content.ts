import { getCollection, type CollectionEntry } from 'astro:content';

export type Matter = CollectionEntry<'matters'>;
export type Lawyer = CollectionEntry<'lawyers'>;
export type Insight = CollectionEntry<'insights'>;

const byOrder = <T extends { data: { order: number } }>(a: T, b: T) => a.data.order - b.data.order;

/** All matters in CMS order. */
export async function getMatters(): Promise<Matter[]> {
  return (await getCollection('matters')).sort(byOrder);
}

/** All lawyers in CMS order. */
export async function getLawyers(): Promise<Lawyer[]> {
  return (await getCollection('lawyers')).sort(byOrder);
}

/** All insights in CMS order. */
export async function getInsights(): Promise<Insight[]> {
  return (await getCollection('insights')).sort(byOrder);
}
