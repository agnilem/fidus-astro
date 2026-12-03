// GENERATED from astro/src/pages/index.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import { getLawyers, getMatters, getInsights } from '@/lib/content';
import HomeHero from '@/components/sections/home/HomeHero';
import HomeHeroStage from '@/components/sections/home/HomeHeroStage';
import HomePractice from '@/components/sections/home/HomePractice';
import HomeMatters from '@/components/sections/home/HomeMatters';
import HomeApproach from '@/components/sections/home/HomeApproach';
import HomeTrackRecord from '@/components/sections/home/HomeTrackRecord';
import HomeTeam from '@/components/sections/home/HomeTeam';
import HomeInsights from '@/components/sections/home/HomeInsights';
import HomeCredentials from '@/components/sections/home/HomeCredentials';

export default async function Index() {
  const home = site.home;
  const matters = (await getMatters()).slice(0, 5).map((m) => ({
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
  const lawyers = await getLawyers();
  const partners = home.team.stage.partners.map((p) => {
    const l = lawyers.find((x) => x.data.slug === p.lawyer);
    return { name: l?.data.name ?? '', photo: l?.data.photo ?? '', photoAlt: l?.data.photo_alt ?? '', role: p.role, thumbAlt: p.thumbAlt };
  });
  const insights = (await getInsights()).slice(0, 3).map((i) => ({
    href: `/insights/${i.data.slug}`,
    category: i.data.category,
    readTime: i.data.read_time,
    title: i.data.title,
    excerpt: i.data.excerpt,
    cover: i.data.cover,
    coverAlt: i.data.cover_alt,
  }));

  return (
    <>
      <Base route="/">
        <HomeHero {...home.hero} />
        <HomeHeroStage {...home.stage} />
        <HomePractice {...home.practice} />
        <HomeMatters {...home.matters} items={matters} />
        <HomeApproach {...home.approach} />
        <HomeTrackRecord {...home.trackRecord} />
        <HomeTeam pill={home.team.pill} heading={home.team.heading} partners={partners} filters={home.team.stage.filters} />
        <HomeInsights {...home.insights} items={insights} />
        <HomeCredentials {...home.credentials} />
      </Base>
    </>
  );
}
