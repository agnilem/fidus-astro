// GENERATED from astro/src/components/sections/insights/InsightBody.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import ArticleIndex from '@/components/ui/ArticleIndex';
import InsightShare from '@/components/sections/insights/InsightShare';

interface Props {
  author: { name: string; role: string; photo: string; photoAlt?: string } | undefined;
  share: { label: string; copy: { label: string; copied: string; ariaLabel: string }; links: { label: string; href: string }[] };
  indexLabel: string;
  sections: { id: string; number: string; title: string; text: string }[];
  quote: string;
  disclaimer: string;
}

export default function InsightBody({ author, share, indexLabel, sections, quote, disclaimer }: Props) {
  const before = sections.slice(0, 3);
  const after = sections.slice(3);

  return (
    <>
      <section className="idb">
        <aside className="idb-side">
          {author && (
            <div className="idb-author">
              <img className="idb-avatar" src={author.photo} alt={author.photoAlt ?? ''} width="56" height="56" loading="lazy" decoding="async" />
              <div className="idb-name">
                <p className="idb-author-name t-body-m">{author.name}</p>
                <p className="idb-author-role t-body-s">{author.role}</p>
              </div>
            </div>
          )}
          <div className="idb-hairline"></div>
          <InsightShare label={share.label} copy={share.copy} links={share.links} />
          <div className="idb-hairline"></div>
          <div className="idb-index">
            <ArticleIndex label={indexLabel} items={sections.map((s) => ({ title: s.title, href: `#${s.id}` }))} />
          </div>
        </aside>
        <div className="idb-text">
          {before.map((s) => (
            <div className="idb-section" id={s.id}>
              <div className="idb-heading">
                <p className="idb-number t-body-s">{s.number}</p>
                <h4 className="idb-section-title t-heading-h4">{s.title}</h4>
              </div>
              <div className="idb-para"><p className="idb-para-text t-body-l">{s.text}</p></div>
            </div>
          ))}
          <div className="idb-quote">
            <div className="idb-bar"></div>
            <h3 className="idb-quote-text idb-quote-d t-heading-h3">{quote}</h3>
            <h4 className="idb-quote-text idb-quote-p t-heading-h4">{quote}</h4>
          </div>
          {after.map((s) => (
            <div className="idb-section" id={s.id}>
              <div className="idb-heading">
                <p className="idb-number t-body-s">{s.number}</p>
                <h4 className="idb-section-title t-heading-h4">{s.title}</h4>
              </div>
              <div className="idb-para"><p className="idb-para-text t-body-l">{s.text}</p></div>
            </div>
          ))}
          <div className="idb-disclaimer"><p className="idb-disclaimer-text t-body-s">{disclaimer}</p></div>
        </div>
      </section>
    </>
  );
}
