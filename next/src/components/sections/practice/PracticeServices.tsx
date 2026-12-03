// GENERATED from astro/src/components/sections/practice/PracticeServices.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  title: string;
  items: { title: string; text: string }[];
  rowPad?: string;
}

export default function PracticeServices({ pill, title, items, rowPad = '24px' }: Props) {
  return (
    <>
      <section className="psv-section" style={sx(`--psv-pad:${rowPad}`)}>
        <div className="psv-label">
          <Pill label={pill} border="skin" data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s;--ap-delay:0s")} />
          <h3 className="psv-heading t-heading-h3" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>{title}</h3>
        </div>
        <div className="psv-rows">
          <div className="psv-divider"></div>
          {items.map((s, i) => (
            <>
              <div className="psv-row" data-fx="appear" style={sx("--ap-y:24px;--ap-dur:0.8s;--ap-delay:0s")}>
                <p className="psv-number t-body-s">{String(i + 1).padStart(2, '0')}</p>
                <div className="psv-text">
                  <h3 className="psv-title">{s.title}</h3>
                  <p className="psv-desc t-body-m">{s.text}</p>
                </div>
              </div>
              <div className="psv-divider"></div>
            </>
          ))}
        </div>
      </section>
    </>
  );
}
