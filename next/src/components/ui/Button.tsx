// GENERATED from astro/src/components/ui/Button.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  label: string;
  href?: string;
  variant?: 'primary' | 'outline' | 'light';
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  newTab?: boolean;
  /** Render a plain <span> (the button sits inside a parent link). */
  asSpan?: boolean;
}

export default function Button({ label, href, variant = 'primary', type = 'button', className: cls, newTab = false, asSpan = false }: Props) {
  const classes = ['btn', 'btn-' + variant, cls];

  return (
    <>
      {href ? (
        <a className={cx(classes)} href={href} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener' : undefined}>
          <span className="btn-fill" />
          <span className="btn-content">
            <span className="btn-label t-button">{label}</span>
            <span className="btn-arrow t-button" aria-hidden="true">→</span>
          </span>
        </a>
      ) : asSpan ? (
        <span className={cx(classes)}>
          <span className="btn-fill" />
          <span className="btn-content">
            <span className="btn-label t-button">{label}</span>
            <span className="btn-arrow t-button" aria-hidden="true">→</span>
          </span>
        </span>
      ) : (
        <button className={cx(classes)} type={type}>
          <span className="btn-fill" />
          <span className="btn-content">
            <span className="btn-label t-button">{label}</span>
            <span className="btn-arrow t-button" aria-hidden="true">→</span>
          </span>
        </button>
      )}
    </>
  );
}
