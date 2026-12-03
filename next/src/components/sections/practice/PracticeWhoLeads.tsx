// GENERATED from astro/src/components/sections/practice/PracticeWhoLeads.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';

interface Partner { name: string; role: string; bio: string; image: string; alt: string }

interface Props {
  pill: string;
  title: string;
  partners: Partner[];
  labelGap?: string;
  portrait?: string;
  portraitPhone?: string;
}

export default function PracticeWhoLeads({ pill, title, partners, labelGap = '20px', portrait = '369px', portraitPhone = '340px' }: Props) {
  return (
    <>
      <section className="pwl-section" style={sx(`--pwl-gap:${labelGap};--pwl-portrait:${portrait};--pwl-portrait-phone:${portraitPhone}`)}>
        <div className="pwl-label">
          <Pill label={pill} border="skin" data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s;--ap-delay:0s")} />
          <h3 className="pwl-heading t-heading-h3" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>{title}</h3>
        </div>
        <div className="pwl-partners">
          {partners.map((p, i) => (
            <div className="pwl-card" data-fx="appear" style={sx(`--ap-y:48px;--ap-dur:0.9s;--ap-delay:${(i * 0.08).toFixed(2)}s`)}>
              <div className="pwl-portrait">
                <img className="pwl-img" src={p.image} alt={p.alt} width="800" height="800" loading="lazy" decoding="async" />
              </div>
              <div className="pwl-info">
                <h4 className="pwl-name t-heading-h4">{p.name}</h4>
                <p className="pwl-role t-body-s">{p.role}</p>
                <p className="pwl-bio t-body-s">{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
