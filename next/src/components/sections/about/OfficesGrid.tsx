// GENERATED from astro/src/components/sections/about/OfficesGrid.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  heading: string;
  items: { tab: string; city: string; street: string; phone: string; hours: string }[];
  bottom?: number;
}

export default function OfficesGrid({ pill, heading, items, bottom = 140 }: Props) {
  return (
    <>
      <section className="ofg" style={sx(`--ofg-pb:${bottom}px`)}>
        <div className="ofg-head">
          <Pill label={pill} border="muted" />
          <h3 className="ofg-heading t-heading-h3">{heading}</h3>
        </div>
        <div className="ofg-row">
          {items.map((o) => (
            <div className="ofg-card">
              <svg className="ofg-tab" viewBox="0 0 178 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" fill="var(--card)" /></svg>
              <div className="ofg-body">
                <div className="ofg-address">
                  <h3 className="ofg-city t-heading-h3">{o.city}</h3>
                  <p className="ofg-street t-body-m">{o.street}</p>
                </div>
                <div className="ofg-line" />
                <div className="ofg-contact">
                  <p className="ofg-phone t-body-m">{o.phone}</p>
                  <p className="ofg-hours t-body-s">{o.hours}</p>
                </div>
              </div>
              <p className="ofg-tab-label t-label">{o.tab}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
