// GENERATED from astro/src/components/sections/matters/MatterTeam.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Person { name: string; role: string; photo: string; photoAlt: string }

interface Props {
  pill: string;
  text: string;
  people: Person[];
}

export default function MatterTeam({ pill, text, people }: Props) {
  return (
    <>
      <section className="mtm-team">
        <div className="mtm-row">
          <div className="mtm-labelcol">
            <Pill label={pill} />
            <p className="mtm-text t-body-s">{text}</p>
          </div>
          <div className="mtm-list">
            {people.map((p) => (
              <div className="mtm-person">
                <div className="mtm-portrait"><img src={p.photo} alt={p.photoAlt} loading="lazy" decoding="async" /></div>
                <div className="mtm-name">
                  <h5 className="mtm-personname t-heading-h5">{p.name}</h5>
                  <p className="mtm-role t-body-s">{p.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
