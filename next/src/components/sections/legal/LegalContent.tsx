// GENERATED from astro/src/components/sections/legal/LegalContent.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  heading: string;
  note: string;
  rows: { number: string; title: string; text: string }[];
}

export default function LegalContent({ pill, heading, note, rows }: Props) {
  return (
    <>
      <section className="lgc">
        <div className="lgc-label">
          <Pill label={pill} border="muted" />
          <h3 className="lgc-heading t-heading-h3">{heading}</h3>
          <p className="lgc-note t-body-m">{note}</p>
        </div>
        <div className="lgc-rows">
          {rows.map((r, i) => (
            <>
              {i > 0 && <div className="lgc-line" />}
              <div className="lgc-row">
                <p className="lgc-num t-label">{r.number}</p>
                <div className="lgc-body">
                  <h4 className="lgc-title t-heading-h4">{r.title}</h4>
                  <p className="lgc-text t-body-m">{r.text}</p>
                </div>
              </div>
            </>
          ))}
        </div>
      </section>
    </>
  );
}
