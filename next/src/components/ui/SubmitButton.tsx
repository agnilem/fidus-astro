// GENERATED from astro/src/components/ui/SubmitButton.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  label?: string;
  sending?: string;
  success?: string;
  error?: string;
  className?: string;
}

export default function SubmitButton({ label = 'Send', sending = 'Sending…', success = 'Sent', error = 'Try again', className: cls }: Props) {
  return (
    <>
      <button className={cx(['sbtn', cls])} type="submit" data-state="default">
        <span className="sbtn-fill" />
        <span className="sbtn-content">
          <span className="sbtn-label t-button">
            <span className="sbtn-s sbtn-s-default">{label}</span>
            <span className="sbtn-s sbtn-s-loading">{sending}</span>
            <span className="sbtn-s sbtn-s-success">{success}</span>
            <span className="sbtn-s sbtn-s-error">{error}</span>
          </span>
          <span className="sbtn-arrow t-button" aria-hidden="true">
            <span className="sbtn-s sbtn-s-default">→</span>
            <span className="sbtn-s sbtn-s-loading">…</span>
            <span className="sbtn-s sbtn-s-success">✓</span>
            <span className="sbtn-s sbtn-s-error">↻</span>
          </span>
        </span>
      </button>
    </>
  );
}
