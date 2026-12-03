// GENERATED from astro/src/components/sections/about/AboutPrinciples.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  heading: string;
  items: { number: string; title: string; text: string }[];
}

export default function AboutPrinciples({ pill, heading, items }: Props) {
  return (
    <>
      <section className="apr">
        <div className="apr-label">
          <Pill label={pill} border="muted" />
          <h3 className="apr-heading t-heading-h3">{heading}</h3>
        </div>
        <div className="apr-rows">
          {items.map((it, i) => (
            <>
              {i > 0 && <div className="apr-line" />}
              <div className="apr-row">
                <p className="apr-num t-label">{it.number}</p>
                <div className="apr-text">
                  <h4 className="apr-title t-heading-h4">{it.title}</h4>
                  <p className="apr-desc t-body-m">{it.text}</p>
                </div>
              </div>
            </>
          ))}
        </div>
      </section>
    </>
  );
}
