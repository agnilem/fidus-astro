// GENERATED from astro/src/components/sections/matters/MattersHero.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Fact { value: string; label: string }

interface Props {
  title: string;
  facts: Fact[];
  intro: string;
}

export default function MattersHero({ title, facts, intro }: Props) {
  return (
    <>
      <section className="mh-hero">
        <h1 className="mh-title t-heading-h1">{title}</h1>
        <div className="mh-row">
          <div className="mh-facts">
            {facts.map((f) => (
              <div className="mh-fact">
                <h3 className="mh-value t-heading-h3">{f.value}</h3>
                <p className="mh-label t-body-s">{f.label}</p>
              </div>
            ))}
          </div>
          <div className="mh-desc"><p className="mh-intro t-body-l">{intro}</p></div>
        </div>
      </section>
    </>
  );
}
