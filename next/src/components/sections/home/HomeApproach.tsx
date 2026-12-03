// GENERATED from astro/src/components/sections/home/HomeApproach.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Step { tab: string; title: string; text: string }

interface Props {
  pill: string;
  heading: string[];
  steps: Step[];
}

export default function HomeApproach({ pill, heading, steps }: Props) {
  const delays = ['0s', '0.08s', '0.16s', '0.24s'];

  return (
    <>
      <section className="ha">
        <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
        <div className="ha-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h2 className="ha-h2 t-heading-h2">{heading[0]}</h2>
          <h2 className="ha-h2 ha-soft t-heading-h2">{heading[1]}</h2>
        </div>
        <div className="ha-steps">
          {steps.map((s, i) => (
            <div className="ha-folder" data-fx="appear" style={sx(`--ap-y:48px;--ap-dur:0.9s;--ap-delay:${delays[i] ?? '0s'}`)}>
              <svg className="ha-tab" viewBox="0 0 110 34" width="110" height="34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H82C94 0 96 34 110 34H0Z" /></svg>
              <div className="ha-body">
                <h3 className="ha-title t-heading-h3">{s.title}</h3>
                <p className="ha-text t-body-m">{s.text}</p>
              </div>
              <p className="ha-label t-body-s">{s.tab}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
