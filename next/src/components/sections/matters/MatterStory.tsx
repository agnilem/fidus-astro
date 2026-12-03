// GENERATED from astro/src/components/sections/matters/MatterStory.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import CaseIndex from '@/components/ui/CaseIndex';

interface Part { id: string; number: string; title: string; text: string }

interface Props {
  indexLabel: string;
  parts: Part[];
}

export default function MatterStory({ indexLabel, parts }: Props) {
  return (
    <>
      <section className="mst-story">
        <div className="mst-row">
          <div className="mst-side">
            <CaseIndex label={indexLabel} items={parts.map((p) => ({ number: p.number, title: p.title, href: `#${p.id}` }))} />
          </div>
          <div className="mst-body">
            {parts.map((p) => (
              <div className="mst-part" id={p.id}>
                <h3 className="mst-title t-heading-h3">{p.title}</h3>
                <p className="mst-text t-body-l">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
