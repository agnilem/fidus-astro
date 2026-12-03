// GENERATED from astro/src/components/ui/MatterFolder.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';

interface Props {
  slug: string;
  number: string;
  title: string;
  category: string;
  sector: string;
  resultValue: string;
  resultLabel: string;
  cover: string;
  coverAlt: string;
  /** "Matter No." */
  prefix: string;
  variant?: 'home' | 'list' | 'practice';
  appear?: string;
  lazy?: boolean;
  className?: string;
}

export default function MatterFolder({
  slug,
  number,
  title,
  category,
  sector,
  resultValue,
  resultLabel,
  cover,
  coverAlt,
  prefix,
  variant = 'home',
  appear,
  lazy = true,
  className: extra,
}: Props) {
  return (
    <>
      <a
        className={cx(['mf-folder', `mf-folder--${variant}`, extra])}
        href={`/matters/${slug}`}
        data-fx={appear ? 'appear' : undefined}
        style={sx(appear)}
      >
        <svg className="mf-tab" viewBox="0 0 178 34" width="178" height="34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" /></svg>
        <div className="mf-body">
          <div className="mf-cover">
            <img src={cover} alt={coverAlt} width="1000" height="750" loading={lazy ? 'lazy' : 'eager'} decoding="async" />
          </div>
          <div className="mf-content">
            <h4 className="mf-title t-heading-h4">{title}</h4>
            <div className="mf-tags">
              <span className="mf-tag"><span className="t-label">{category}</span></span>
              <span className="mf-tag"><span className="t-label">{sector}</span></span>
            </div>
            <div className="mf-divider"></div>
            <div className="mf-result">
              <h3 className="mf-value t-heading-h3">{resultValue}</h3>
              <p className="mf-label t-body-s">{resultLabel}</p>
            </div>
          </div>
        </div>
        <div className="mf-tablabel t-body-s"><p>{prefix}</p><p>{number}</p></div>
      </a>
    </>
  );
}
