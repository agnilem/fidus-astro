// GENERATED from astro/src/components/sections/matters/MatterOutcome.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Metric { value: string; label: string }

interface Props {
  title: string;
  pill: string;
  metrics: Metric[];
}

export default function MatterOutcome({ title, pill, metrics }: Props) {
  return (
    <>
      <section className="mo-outcome">
        <div className="mo-panel">
          <div className="mo-head">
            <h3 className="mo-title t-heading-h3">{title}</h3>
            <Pill label={pill} border="muted" tone="light" />
          </div>
          <div className="mo-metrics">
            {metrics.map((m) => (
              <div className="mo-metric">
                <p className="mo-value t-numbers">{m.value}</p>
                <p className="mo-label t-body-s">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
