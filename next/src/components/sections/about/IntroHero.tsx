// GENERATED from astro/src/components/sections/about/IntroHero.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';

interface Props {
  headline: string;
  headlineSoft: string;
  lead: string;
  wide?: boolean;
  pad?: 'about' | 'default';
}

export default function IntroHero({ headline, headlineSoft, lead, wide = false, pad = 'default' }: Props) {
  return (
    <>
      <section className={cx(['ih', pad === 'about' && 'ih-about', wide && 'ih-wide'])}>
        <div className="ih-headline" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h1 className="ih-h1 t-heading-h1"><span className="ih-main">{headline}</span><span className="ih-soft">{headlineSoft}</span></h1>
        </div>
        <div className="ih-lead-row" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.16s")}>
          <p className="ih-lead t-body-l">{lead}</p>
        </div>
      </section>
    </>
  );
}
