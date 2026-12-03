// GENERATED from astro/src/components/sections/matters/MatterTimeline.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Step { day: string; title: string; text: string }

interface Props {
  title: string;
  prefix: string;
  number: string;
  steps: Step[];
}

export default function MatterTimeline({ title, prefix, number, steps }: Props) {
  return (
    <>
      <section className="mtl-timeline">
        <div className="mtl-folder">
          <svg className="mtl-tab" viewBox="0 0 178 34" width="178" height="34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" /></svg>
          <div className="mtl-body">
            <div className="mtl-titlewrap"><h3 className="mtl-title t-heading-h3">{title}</h3></div>
            <div className="mtl-steps">
              {steps.map((s, i) => (
                <div className="mtl-step">
                  <h3 className="mtl-day t-heading-h3">{s.day}</h3>
                  <div className="mtl-track">
                    <span className={cx(['mtl-dot', i === steps.length - 1 && 'mtl-dot--last'])}></span>
                    <span className="mtl-line"></span>
                  </div>
                  <div className="mtl-copy">
                    <p className="mtl-steptitle t-body-l">{s.title}</p>
                    <p className="mtl-text t-body-s">{s.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="mtl-tablabel t-body-s"><p>{prefix}</p><p>{number}</p></div>
        </div>
      </section>
    </>
  );
}
