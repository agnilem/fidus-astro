// GENERATED from astro/src/components/ui/Pill.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  label: string;
  border?: 'soft' | 'skin' | 'muted';
  tone?: 'brown' | 'light';
  className?: string;
  [attr: string]: unknown;
}

export default function Pill({ label, border = 'soft', tone = 'brown', className: cls, ...rest }: Props) {
  return (
    <>
      <div className={cx(['pill', 'pill-' + border, tone === 'light' && 'pill-light', cls])} {...rest}>
        <p className="pill-text t-label">{label}</p>
      </div>
    </>
  );
}
