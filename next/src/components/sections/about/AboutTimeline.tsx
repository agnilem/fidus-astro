// GENERATED from astro/src/components/sections/about/AboutTimeline.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  tab: string;
  heading: string;
  events: { year: string; title: string; text: string; current?: boolean }[];
}

export default function AboutTimeline({ tab, heading, events }: Props) {
  return (
    <>
      <section className="atl">
        <div className="atl-folder">
          <svg className="atl-tab" viewBox="0 0 178 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" fill="var(--card)" /></svg>
          <div className="atl-body">
            <h3 className="atl-heading t-heading-h3">{heading}</h3>
            <div className="atl-grid">
              {events.map((e) => (
                <div className="atl-event">
                  <h3 className="atl-year t-heading-h3">{e.year}</h3>
                  <div className="atl-marker">
                    <span className="atl-line" />
                    <span className={cx(['atl-dot', e.current && 'atl-dot-now'])} />
                  </div>
                  <div className="atl-text">
                    <p className="atl-title t-body-l">{e.title}</p>
                    <p className="atl-desc t-body-s">{e.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <p className="atl-tab-label t-label">{tab}</p>
        </div>
      </section>
    </>
  );
}
