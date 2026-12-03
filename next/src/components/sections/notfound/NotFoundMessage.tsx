// GENERATED from astro/src/components/sections/notfound/NotFoundMessage.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Button from '@/components/ui/Button';

interface Props {
  code: string;
  stamp: string;
  headline: string;
  headlineSoft: string;
  lead: string;
  buttons: { label: string; href: string; variant: string }[];
}

export default function NotFoundMessage({ code, stamp, headline, headlineSoft, lead, buttons }: Props) {
  return (
    <>
      <section className="nfm">
        <div className="nfm-code">
          <p className="nfm-num">{code}</p>
          <div className="nfm-stamp"><p className="nfm-stamp-text">{stamp}</p></div>
        </div>
        <div className="nfm-title">
          <h1 className="nfm-h1 t-heading-h1">{headline}<br /><span className="nfm-soft">{headlineSoft}</span></h1>
        </div>
        <p className="nfm-lead t-body-l">{lead}</p>
        <div className="nfm-buttons">
          {buttons.map((b) => <Button label={b.label} href={b.href} variant={b.variant === 'outline' ? 'outline' : 'primary'} />)}
        </div>
      </section>
    </>
  );
}
