// GENERATED from astro/src/components/ui/LoadMore.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  label: string;
  loadingLabel: string;
  hidden?: boolean;
  className?: string;
}

export default function LoadMore({ label, loadingLabel, hidden = false, className: cls }: Props) {
  return (
    <>
      <button
        type="button"
        className={cx(['lm', cls])}
        data-lm-button
        data-state={hidden ? 'hidden' : 'default'}
        hidden={hidden}
        aria-label={label}
        data-loading-label={loadingLabel}
      >
        <span className="lm-label t-button">{label}</span>
        <span className="lm-spinner" aria-hidden="true"><span className="lm-conic"></span></span>
      </button>
    </>
  );
}
