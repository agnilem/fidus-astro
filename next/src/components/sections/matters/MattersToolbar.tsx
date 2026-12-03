// GENERATED from astro/src/components/sections/matters/MattersToolbar.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Filter { label: string; value: string }

interface Props {
  filters: Filter[];
  viewGrid: string;
  viewIndex: string;
}

export default function MattersToolbar({ filters, viewGrid, viewIndex }: Props) {
  return (
    <>
      <div className="mt-toolbar" data-fx="matters-view">
        <div className="mt-hairline"></div>
        <div className="mt-bar">
          <div className="mt-filters" role="group">
            {filters.map((f, i) => (
              <button type="button" className={cx(['mt-chip', i === 0 && 'is-active'])} data-mv-filter={f.value} aria-pressed={i === 0 ? 'true' : 'false'}>
                <span className="mt-text t-body-s">{f.label}</span>
                <span className="mt-active" aria-hidden="true"><span className="t-body-s">{f.label}</span></span>
              </button>
            ))}
          </div>
          <div className="mt-right">
            <div className="mt-toggle" role="group">
              <button type="button" className="mt-view is-active" data-mv-view="grid" aria-pressed="true">
                <span className="mt-text t-body-s">{viewGrid}</span>
                <span className="mt-active" aria-hidden="true"><span className="t-body-s">{viewGrid}</span></span>
              </button>
              <button type="button" className="mt-view" data-mv-view="index" aria-pressed="false">
                <span className="mt-text t-body-s">{viewIndex}</span>
                <span className="mt-active" aria-hidden="true"><span className="t-body-s">{viewIndex}</span></span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
