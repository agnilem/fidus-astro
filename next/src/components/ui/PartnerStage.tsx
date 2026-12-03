// GENERATED from astro/src/components/ui/PartnerStage.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';

interface Partner {
  name: string;
  role: string;
  photo: string;
  photoAlt: string;
  thumbAlt: string;
}
interface Filter { label: string; partner: number }

interface Props {
  partners: Partner[];
  filters: Filter[];
  showNames?: [boolean, boolean, boolean];
  className?: string;
}

export default function PartnerStage({ partners, filters, showNames = [true, true, true], className: cls }: Props) {
  const active = 0;

  return (
    <>
      <div
        className={cx(['ps', cls, !showNames[0] && 'ps-no-names-d', !showNames[1] && 'ps-no-names-t', !showNames[2] && 'ps-no-names-p'])}
        data-fx="partner-stage"
        data-active={active}
      >
        <div className="ps-stage">
          {partners.map((p, i) => (
            <div className={cx(['ps-card', i === active && 'is-active'])} data-ps-card={i} aria-hidden={i === active ? undefined : 'true'}>
              <div className="ps-pcard">
                <div className="ps-portrait">
                  <img src={p.photo} alt={p.photoAlt} width="800" height="800" loading="lazy" decoding="async" />
                  <div className="ps-wipe"></div>
                </div>
                <div className="ps-caption">
                  <p className="ps-name t-body-s">{p.name}</p>
                  <p className="ps-role t-body-s">{p.role}</p>
                </div>
              </div>
            </div>
          ))}
          <div className="ps-giants" style={sx("transform:translateX(-80px)")} aria-hidden="true">
            {partners.map((p, i) => (
              <div className={cx(['ps-giant', i === active && 'is-active'])} data-ps-giant={i}>
                <p className="ps-giant-text t-numbers">{p.name}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="ps-filters">
          {filters.map((f) => (
            <button className={cx(['ps-filter', f.partner === active && 'is-active'])} type="button" data-ps-pick={f.partner} aria-pressed={f.partner === active ? 'true' : 'false'}>
              <span className="t-body-s">{f.label}</span>
            </button>
          ))}
        </div>
        <div className="ps-thumbs">
          {partners.map((p, i) => (
            <button className={cx(['ps-thumb', i === active && 'is-active'])} type="button" data-ps-pick={i} aria-pressed={i === active ? 'true' : 'false'} aria-label={p.name}>
              <img src={p.photo} alt={p.thumbAlt} width="800" height="800" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
