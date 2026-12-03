// GENERATED from astro/src/pages/companies.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import PracticeHero from '@/components/sections/practice/PracticeHero';
import PracticeImage from '@/components/sections/practice/PracticeImage';
import PracticeFacts from '@/components/sections/practice/PracticeFacts';
import PracticeServices from '@/components/sections/practice/PracticeServices';
import PracticePricing from '@/components/sections/practice/PracticePricing';
import PracticeWhoLeads from '@/components/sections/practice/PracticeWhoLeads';
import PracticeRelated from '@/components/sections/practice/PracticeRelated';
import PracticeFaq from '@/components/sections/practice/PracticeFaq';
import site from '@/content/site.json';
import { getMatters } from '@/lib/content';

export default async function Companies() {
  const c = site.companies;
  const matters = (await getMatters())
    .filter((m) => c.related.categories.some((cat) => m.data.category.includes(cat)))
    .slice(0, c.related.limit)
    .map((m) => ({
      slug: m.data.slug,
      number: m.data.number,
      title: m.data.title,
      category: m.data.category,
      sector: m.data.sector,
      resultValue: m.data.result_value,
      resultLabel: m.data.result_label,
      cover: m.data.cover,
      coverAlt: m.data.cover_alt,
    }));

  return (
    <>
      <Base route="/companies">
        <PracticeHero {...c.hero} />
        <PracticeImage {...c.image} />
        <PracticeFacts facts={c.facts} />
        <PracticeServices {...c.services} rowPad="24px" />
        <PracticePricing {...c.pricing} tabX="32px" tabY="16px" />
        <PracticeWhoLeads {...c.whoLeads} labelGap="20px" portrait="369px" portraitPhone="340px" />
        <PracticeRelated title={c.related.title} button={c.related.button} prefix={c.related.prefix} matters={matters} />
        <PracticeFaq {...c.faq} />
      </Base>
    </>
  );
}
