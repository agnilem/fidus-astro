// GENERATED from astro/src/components/sections/matters/MatterFacts.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Fact { label: string; value: string }

interface Props {
  facts: Fact[];
}

export default function MatterFacts({ facts }: Props) {
  return (
    <>
      <section className="mfc-facts">
        <div className="mfc-row">
          {facts.map((f) => (
            <div className="mfc-item">
              <p className="mfc-label t-label">{f.label}</p>
              <h5 className="mfc-value t-heading-h5">{f.value}</h5>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
