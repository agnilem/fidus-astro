// GENERATED from astro/src/pages/terms.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import IntroHero from '@/components/sections/about/IntroHero';
import LegalContent from '@/components/sections/legal/LegalContent';

export default function Terms() {
  const c = site.terms;

  return (
    <>
      <Base route="/terms" cta={false}>
        <IntroHero headline={c.hero.headline} headlineSoft={c.hero.headlineSoft} lead={c.hero.lead} />
        <LegalContent pill={c.pill} heading={c.heading} note={c.note} rows={c.rows} />
      </Base>
    </>
  );
}
