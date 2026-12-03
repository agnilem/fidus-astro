// GENERATED from astro/src/components/sections/home/HomeTrackRecord.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Figure { number: string; title: string; text: string }

interface Props {
  pill: string;
  heading: string[];
  note: string;
  figures: Figure[];
}

export default function HomeTrackRecord({ pill, heading, note, figures }: Props) {
  return (
    <>
      <section className="ht">
        <div className="ht-intro" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s")}>
          <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
          <div className="ht-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
            <h2 className="ht-h2 t-heading-h2">{heading[0]}</h2>
            <h2 className="ht-h2 t-heading-h2">{heading[1]}</h2>
            <h2 className="ht-h2 ht-soft t-heading-h2">{heading[2]}</h2>
          </div>
          <p className="ht-note t-body-m">{note}</p>
        </div>
        <div className="ht-figures">
          {figures.map((f, i) => (
            <div className="ht-figure" data-fx="appear" style={sx(`--ap-y:32px;--ap-dur:0.9s;--ap-delay:${(i + 1) / 10}s`)}>
              <p className="ht-num t-numbers">{f.number}</p>
              <div className="ht-text">
                <h5 className="ht-title t-heading-h5">{f.title}</h5>
                <p className="ht-desc t-body-m">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
