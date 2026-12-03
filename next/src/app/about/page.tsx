// GENERATED from astro/src/pages/about.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import IntroHero from '@/components/sections/about/IntroHero';
import AboutCover from '@/components/sections/about/AboutCover';
import AboutFacts from '@/components/sections/about/AboutFacts';
import AboutPrinciples from '@/components/sections/about/AboutPrinciples';
import AboutTimeline from '@/components/sections/about/AboutTimeline';
import OfficesGrid from '@/components/sections/about/OfficesGrid';

export default function About() {
  const c = site.about;

  return (
    <>
      <Base route="/about">
        <IntroHero headline={c.hero.headline} headlineSoft={c.hero.headlineSoft} lead={c.hero.lead} wide pad="about" />
        <AboutCover src={c.cover.src} alt={c.cover.alt} width={c.cover.width} height={c.cover.height} />
        <AboutFacts facts={c.facts} />
        <AboutPrinciples pill={c.principles.pill} heading={c.principles.heading} items={c.principles.items} />
        <AboutTimeline tab={c.timeline.tab} heading={c.timeline.heading} events={c.timeline.events} />
        <OfficesGrid pill={c.offices.pill} heading={c.offices.heading} items={c.offices.items} bottom={140} />
      </Base>
    </>
  );
}
