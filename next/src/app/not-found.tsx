// GENERATED from astro/src/pages/404.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import NotFoundMessage from '@/components/sections/notfound/NotFoundMessage';

export default function NotFound() {
  const c = site.notFound;

  return (
    <>
      <Base route="/404" noindex cta={false}>
        <NotFoundMessage code={c.code} stamp={c.stamp} headline={c.headline} headlineSoft={c.headlineSoft} lead={c.lead} buttons={c.buttons} />
      </Base>
    </>
  );
}
