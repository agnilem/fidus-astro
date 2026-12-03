// GENERATED from astro/src/components/ui/PracticeFolder.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import Button from '@/components/ui/Button';

interface Service { number: string; name: string; description: string }
interface Tab {
  label: string;
  cover: string;
  coverAlt: string;
  caption: string;
  services: Service[];
  button: { label: string; href: string };
}

interface Props {
  tabs: Tab[];
  /** 0 = first tab open (Framer "Companies"), 1 = second ("Founders and funds"). */
  active?: number;
  className?: string;
}

export default function PracticeFolder({ tabs, active = 0, className: cls }: Props) {
  return (
    <>
      <div className={cx(['pf', cls])} data-fx="practice-folder" data-active={active}>
        <div className="pf-tabs" role="tablist">
          {tabs.map((t, i) => (
            <button className={cx(['pf-tab', `pf-tab-${i + 1}`])} type="button" role="tab" aria-selected={i === active ? 'true' : 'false'} data-pf-tab={i}>
              {i === 0 ? (
                <>
                  <svg className="pf-shape pf-shape-on" viewBox="0 0 258 41" preserveAspectRatio="none" aria-hidden="true"><path d="M0 41V16Q0 0 16 0H230C244 0 246 41 258 41Z" /></svg>
                  <svg className="pf-shape pf-shape-off pf-shape-tall" viewBox="0 0 258 59" preserveAspectRatio="none" aria-hidden="true"><path d="M0 41V16Q0 0 16 0H230C244 0 246 41 258 41Z" /><path d="M0 41H18A18 18 0 0 0 0 59Z" /></svg>
                </>
              ) : (
                <>
                  <svg className="pf-shape pf-shape-on" viewBox="0 0 273 41" preserveAspectRatio="none" aria-hidden="true"><path d="M0 41C12 41 14 0 28 0H245C257 0 259 41 273 41Z" /></svg>
                  <svg className="pf-shape pf-shape-off" viewBox="0 0 273 41" preserveAspectRatio="none" aria-hidden="true"><path d="M0 41C12 41 14 0 28 0H245C257 0 259 41 273 41Z" /></svg>
                </>
              )}
              <span className="pf-tab-label t-body-m">{t.label}</span>
            </button>
          ))}
        </div>
        <div className="pf-body">
          {tabs.map((t, i) => (
            <div className="pf-panel" role="tabpanel" data-pf-panel={i} hidden={i !== active}>
              <div className="pf-media">
                <div className="pf-cover">
                  <img src={t.cover} alt={t.coverAlt} width="1280" height="854" loading="lazy" decoding="async" />
                </div>
                <p className="pf-caption t-body-s">{t.caption}</p>
              </div>
              <div className="pf-services">
                <div className="pf-list">
                  {t.services.map((s) => (
                    <div className="pf-service">
                      <p className="pf-num t-body-s">{s.number}</p>
                      <p className="pf-name t-body-l">{s.name}</p>
                      <p className="pf-desc t-body-s">{s.description}</p>
                    </div>
                  ))}
                </div>
                <Button label={t.button.label} href={t.button.href} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
