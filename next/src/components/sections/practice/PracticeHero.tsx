// GENERATED from astro/src/components/sections/practice/PracticeHero.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  titleStart: string;
  titleEnd: string;
  lead: string;
}

export default function PracticeHero({ pill, titleStart, titleEnd, lead }: Props) {
  return (
    <>
      <section className="ph-hero">
        <Pill label={pill} border="skin" data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s;--ap-delay:0s")} />
        <div className="ph-headline" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h1 className="ph-title t-heading-h1"><span className="ph-title-start">{titleStart}</span><br /><span className="ph-title-end">{titleEnd}</span></h1>
        </div>
        <div className="ph-lead-row" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.16s")}>
          <p className="ph-lead t-body-l">{lead}</p>
        </div>
      </section>
    </>
  );
}
