// GENERATED from astro/src/components/sections/practice/PracticePricing.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';

interface Phase { name: string; duration: string; offset: number; width: number; tone: string }

interface Props {
  fee: { tab: string; title: string; text: string };
  timeline: { tab: string; phases: Phase[] };
  tabX?: string;
  tabY?: string;
}

export default function PracticePricing({ fee, timeline, tabX = '32px', tabY = '16px' }: Props) {
  const tab = '<path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" />';

  return (
    <>
      <section className="ppr-section" style={sx(`--ppr-tab-x:${tabX};--ppr-tab-y:${tabY}`)}>
        <div className="ppr-grid">
          <div className="ppr-folder" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0s")}>
            <svg className="ppr-tab" viewBox="0 0 178 34" width="178" height="34" preserveAspectRatio="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tab }} />
            <div className="ppr-body ppr-body-fee">
              <h3 className="ppr-title t-heading-h3">{fee.title}</h3>
              <p className="ppr-text t-body-l">{fee.text}</p>
            </div>
            <p className="ppr-tablabel t-label">{fee.tab}</p>
          </div>
          <div className="ppr-folder" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0.08s")}>
            <svg className="ppr-tab" viewBox="0 0 178 34" width="178" height="34" preserveAspectRatio="none" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tab }} />
            <div className="ppr-body ppr-body-time">
              {timeline.phases.map((p) => (
                <div className="ppr-phase">
                  <div className="ppr-name">
                    <p className="ppr-phase-name">{p.name}</p>
                    <p className="ppr-phase-time t-body-s">{p.duration}</p>
                  </div>
                  <div className="ppr-track">
                    <div className="ppr-line"></div>
                    {p.offset > 0 && <div className="ppr-offset" style={sx(`width:${p.offset}%`)}></div>}
                    <div className={cx(['ppr-bar', p.tone === 'light' && 'ppr-bar-light'])} style={sx(`width:${p.width}%`)}></div>
                  </div>
                </div>
              ))}
            </div>
            <p className="ppr-tablabel t-label">{timeline.tab}</p>
          </div>
        </div>
      </section>
    </>
  );
}
