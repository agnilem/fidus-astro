import type { MetadataRoute } from 'next';
import { getMatters, getInsights } from '../lib/content-loader';

export const dynamic = 'force-static';
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://fidus-next.startfrom.co';

/** Same URLs as the Astro sitemap: every page except the 404, plus every matter and insight. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = ['/', '/about', '/companies', '/contact', '/funds', '/insights', '/matters', '/privacy', '/terms'];
  const matters = (await getMatters()).map((m) => `/matters/${m.data.slug}`);
  const insights = (await getInsights()).map((i) => `/insights/${i.data.slug}`);
  return [...pages, ...insights, ...matters].map((p) => ({ url: new URL(p, SITE).href }));
}
