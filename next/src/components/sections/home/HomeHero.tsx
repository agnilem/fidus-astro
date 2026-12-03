// GENERATED from astro/src/components/sections/home/HomeHero.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Button from '@/components/ui/Button';

interface Props {
  headline: string;
  subheadline: string;
  button: { label: string; href: string };
}

export default function HomeHero({ headline, subheadline, button }: Props) {
  return (
    <>
      <section className="hh">
        <h1 className="hh-title t-heading-h1" data-fx="text-reveal">{headline}</h1>
        <div className="hh-row">
          <p className="hh-sub t-body-l" data-fx="appear" data-appear="mount" style={sx("--ap-y:24px;--ap-dur:0.8s;--ap-delay:0.5s")}>{subheadline}</p>
          <div className="hh-cta" data-fx="appear" data-appear="mount" style={sx("--ap-y:24px;--ap-dur:0.8s;--ap-delay:0.65s")}>
            <Button label={button.label} href={button.href} />
          </div>
        </div>
      </section>
    </>
  );
}
