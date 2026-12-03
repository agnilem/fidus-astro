// GENERATED from astro/src/pages/matters.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import MattersHero from '@/components/sections/matters/MattersHero';
import MattersToolbar from '@/components/sections/matters/MattersToolbar';
import MattersGrid from '@/components/sections/matters/MattersGrid';
import MattersIndex from '@/components/sections/matters/MattersIndex';
import site from '@/content/site.json';
import { getMatters } from '@/lib/content';

export default async function Matters() {
  const copy = site.matters;
  const items = (await getMatters()).map(({ data: m }) => ({
    slug: m.slug,
    number: m.number,
    title: m.title,
    category: m.category,
    sector: m.sector,
    year: m.year,
    outcome: m.outcome,
    resultValue: m.result_value,
    resultLabel: m.result_label,
    cover: m.cover,
    coverAlt: m.cover_alt,
  }));

  return (
    <>
      <Base route="/matters">
        <MattersHero title={copy.title} facts={copy.facts} intro={copy.intro} />
        <MattersToolbar filters={copy.filters} viewGrid={copy.viewGrid} viewIndex={copy.viewIndex} />
        <MattersGrid items={items} prefix={copy.folderPrefix} empty={copy.empty} />
        <MattersIndex items={items} header={copy.indexHeader} arrow={copy.indexArrow} empty={copy.empty} />
      </Base>
    </>
  );
}
