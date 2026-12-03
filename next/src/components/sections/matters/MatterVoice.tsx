// GENERATED from astro/src/components/sections/matters/MatterVoice.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Props {
  pill: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export default function MatterVoice({ pill, quote, name, role, initials }: Props) {
  return (
    <>
      <section className="mvc-voice">
        <div className="mvc-row">
          <div className="mvc-labelcol"><Pill label={pill} /></div>
          <div className="mvc-body">
            <h3 className="mvc-quote t-heading-h3">{quote}</h3>
            <div className="mvc-attr">
              <div className="mvc-avatar"><p className="t-label">{initials}</p></div>
              <div className="mvc-name">
                <p className="mvc-person t-body-m">{name}</p>
                <p className="mvc-role t-body-s">{role}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
