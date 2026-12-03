// GENERATED from astro/src/components/sections/insights/InsightHeader.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Pill from '@/components/ui/Pill';

interface Props {
  back: { label: string; href: string };
  category: string;
  readTime: string;
  separator: string;
  date: string;
  title: string;
  lead: string;
}

export default function InsightHeader({ back, category, readTime, separator, date, title, lead }: Props) {
  return (
    <>
      <section className="idh">
        <a className="idh-back" href={back.href}><span className="idh-back-label t-body-s">{back.label}</span></a>
        <div className="idh-block">
          <div className="idh-eyebrow">
            <Pill label={category} border="muted" />
            <div className="idh-meta">
              <p className="idh-meta-text t-body-s">{readTime}</p>
              <p className="idh-meta-text t-body-s">{separator}</p>
              <p className="idh-meta-text t-body-s">{date}</p>
            </div>
          </div>
          <h1 className="idh-title t-heading-h1">{title}</h1>
          <div className="idh-lead-row">
            <p className="idh-lead t-body-l">{lead}</p>
          </div>
        </div>
      </section>
    </>
  );
}
