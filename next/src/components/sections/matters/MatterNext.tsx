// GENERATED from astro/src/components/sections/matters/MatterNext.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Button from '@/components/ui/Button';

interface Props {
  prefix: string;
  number: string;
  title: string;
  text: string;
  href: string;
  button: string;
  cover: string;
  coverAlt: string;
}

export default function MatterNext({ prefix, number, title, text, href, button, cover, coverAlt }: Props) {
  return (
    <>
      <section className="mnx-next">
        <div className="mnx-panel">
          <div className="mnx-copy">
            <div className="mnx-pill t-label"><p>{prefix}</p><p>{number}</p></div>
            <h2 className="mnx-title t-heading-h2">{title}</h2>
            <p className="mnx-text t-body-l">{text}</p>
            <div className="mnx-buttons"><Button label={button} href={href} /></div>
          </div>
          <div className="mnx-image"><img src={cover} alt={coverAlt} width="1000" height="750" loading="lazy" decoding="async" /></div>
        </div>
      </section>
    </>
  );
}
