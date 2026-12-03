// GENERATED from astro/src/components/sections/home/HomeCredentials.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';
import northgate from '@/icons/logo-northgate-svg';
import meridian from '@/icons/logo-meridian-svg';
import halcyon from '@/icons/logo-halcyon-svg';
import pike from '@/icons/logo-pike-svg';
import atlas from '@/icons/logo-atlas-svg';

interface Logo { id: string; words: string[] }

interface Props {
  label: string;
  logos: Logo[];
}

export default function HomeCredentials({ label, logos }: Props) {
  const marks: Record<string, string> = { northgate, meridian, halcyon, pike, atlas };

  return (
    <>
      <section className="hc">
        <p className="hc-label t-label" data-fx="appear" style={sx("--ap-y:16px;--ap-dur:0.7s")}>{label}</p>
        <div className="hc-logos" data-fx="appear" style={sx("--ap-y:24px;--ap-dur:0.9s;--ap-delay:0.1s")}>
          {logos.map((l) => (
            <div className={cx(['hc-logo', `hc-logo-${l.id}`])}>
              <span className="hc-mark" dangerouslySetInnerHTML={{ __html: marks[l.id] }} />
              {l.id === 'halcyon' ? (
                <>
                  <div className="hc-word"><p className="hc-w1">{l.words[0]}</p></div>
                  <p className="hc-w2">{l.words[1]}</p>
                </>
              ) : (
                <div className="hc-word">
                  {l.words.map((w, i) => <p className={i === 0 ? 'hc-w1' : 'hc-w2'}>{w}</p>)}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
