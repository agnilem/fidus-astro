// GENERATED from astro/src/components/sections/home/HomeTeam.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import PartnerStage from '@/components/ui/PartnerStage';

interface Props {
  pill: string;
  heading: string[];
  partners: { name: string; role: string; photo: string; photoAlt: string; thumbAlt: string }[];
  filters: { label: string; partner: number }[];
}

export default function HomeTeam({ pill, heading, partners, filters }: Props) {
  return (
    <>
      <section className="htm" id="team">
        <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
        <div className="htm-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h2 className="htm-h2 t-heading-h2">{heading[0]}</h2>
          <h2 className="htm-h2 htm-soft t-heading-h2">{heading[1]}</h2>
        </div>
        <PartnerStage partners={partners} filters={filters} showNames={[true, false, true]} />
      </section>
    </>
  );
}
