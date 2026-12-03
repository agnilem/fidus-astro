// GENERATED from astro/src/components/sections/about/AboutFacts.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';

interface Props { facts: { value: string; label: string }[] }

export default function AboutFacts({ facts }: Props) {
  return (
    <>
      <section className="afc">
        <div className="afc-line" />
        <div className="afc-grid">
          {facts.map((f, i) => (
            <div className="afc-fact" data-fx="appear" style={sx(`--ap-y:24px;--ap-dur:0.8s;--ap-delay:${(i * 0.08).toFixed(2)}s`)}>
              <p className="afc-value t-numbers">{f.value}</p>
              <p className="afc-label t-body-s">{f.label}</p>
            </div>
          ))}
        </div>
        <div className="afc-line" />
      </section>
    </>
  );
}
