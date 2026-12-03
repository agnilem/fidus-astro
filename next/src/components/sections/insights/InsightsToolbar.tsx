// GENERATED from astro/src/components/sections/insights/InsightsToolbar.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  filters: { label: string; value: string }[];
  target: string;
}

export default function InsightsToolbar({ filters, target }: Props) {
  return (
    <>
      <div className="itb">
        <div className="itb-hairline"></div>
        <div className="itb-bar">
          <div className="itb-filters" data-fx="insights-filter" data-target={target}>
            {filters.map((f) => (
              <button type="button" className="itb-pill" data-filter={f.value} aria-pressed={f.value === '' ? 'true' : 'false'}>
                <span className="itb-label t-body-s">{f.label}</span>
                <span className="itb-active" aria-hidden="true"><span className="itb-label itb-label-on t-body-s">{f.label}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
