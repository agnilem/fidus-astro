// GENERATED from astro/src/components/sections/insights/InsightsHero.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  title: string;
  facts: { value: string; label: string }[];
  intro: string;
}

export default function InsightsHero({ title, facts, intro }: Props) {
  return (
    <>
      <section className="ish">
        <h1 className="ish-title t-heading-h1">{title}</h1>
        <div className="ish-row">
          <div className="ish-facts">
            {facts.map((f) => (
              <div className="ish-fact">
                <h3 className="ish-value t-heading-h3">{f.value}</h3>
                <p className="ish-label t-body-s">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="ish-desc">
            <p className="ish-intro t-body-l">{intro}</p>
          </div>
        </div>
      </section>
    </>
  );
}
