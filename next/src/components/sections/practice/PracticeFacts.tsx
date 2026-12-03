// GENERATED from astro/src/components/sections/practice/PracticeFacts.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';

interface Props {
  facts: { label: string; value: string }[];
}

export default function PracticeFacts({ facts }: Props) {
  return (
    <>
      <section className="pfc-section">
        <div className="pfc-divider"></div>
        <div className="pfc-grid">
          {facts.map((f, i) => (
            <div className="pfc-fact" data-fx="appear" style={sx(`--ap-y:24px;--ap-dur:0.8s;--ap-delay:${(i * 0.08).toFixed(2)}s`)}>
              <p className="pfc-label t-label">{f.label}</p>
              <h4 className="pfc-value t-heading-h4">{f.value}</h4>
            </div>
          ))}
        </div>
        <div className="pfc-divider"></div>
      </section>
    </>
  );
}
