// GENERATED from astro/src/pages/privacy.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import IntroHero from '@/components/sections/about/IntroHero';
import LegalContent from '@/components/sections/legal/LegalContent';

export default function Privacy() {
  const c = site.privacy;

  return (
    <>
      <Base route="/privacy" cta={false}>
        <IntroHero headline={c.hero.headline} headlineSoft={c.hero.headlineSoft} lead={c.hero.lead} />
        <LegalContent pill={c.pill} heading={c.heading} note={c.note} rows={c.rows} />
      </Base>
    </>
  );
}
