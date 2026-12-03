// GENERATED from astro/src/components/sections/home/HomeMatters.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import Button from '@/components/ui/Button';
import MatterFolder from '@/components/ui/MatterFolder';

interface Item {
  slug: string;
  number: string;
  title: string;
  category: string;
  sector: string;
  resultValue: string;
  resultLabel: string;
  cover: string;
  coverAlt: string;
}

interface Props {
  pill: string;
  heading: string[];
  prefix: string;
  items: Item[];
  all: { image: string; imageAlt: string; count: string; text: string; button: { label: string; href: string } };
}

export default function HomeMatters({ pill, heading, prefix, items, all }: Props) {
  return (
    <>
      <section className="hm">
        <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
        <div className="hm-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <div className="hm-row">
            <h2 className="hm-h2 t-heading-h2">{heading[0]}</h2>
            <h2 className="hm-h2 hm-soft t-heading-h2">{heading[1]}</h2>
          </div>
          <h2 className="hm-h2 t-heading-h2">{heading[2]}</h2>
        </div>
        <div className="hm-grid">
          {items.map((m) => (
            <MatterFolder {...m} prefix={prefix} variant="home" appear="--ap-y:48px;--ap-dur:0.9s;--ap-delay:0s" />
          ))}
          <div className="hm-all" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0.16s")}>
            <img className="hm-all-bg" src={all.image} alt={all.imageAlt} width="1536" height="864" loading="lazy" decoding="async" />
            <div className="hm-count">
              <p className="hm-num t-numbers">{all.count}</p>
              <p className="hm-text t-body-l">{all.text}</p>
            </div>
            <div className="hm-btn"><Button label={all.button.label} href={all.button.href} variant="light" /></div>
          </div>
        </div>
      </section>
    </>
  );
}
