// GENERATED from astro/src/components/sections/matters/MattersIndex.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import IndexRow from '@/components/ui/IndexRow';

interface Item {
  slug: string; number: string; title: string; category: string; year: string; outcome: string; cover: string; coverAlt: string;
}
interface Header { number: string; matter: string; practice: string; year: string; outcome: string }

interface Props {
  items: Item[];
  header: Header;
  arrow: string;
  empty: string;
}

export default function MattersIndex({ items, header, arrow, empty }: Props) {
  return (
    <>
      <div className="mi-index" data-mv-panel="index" hidden>
        <div className="mi-header">
          <div className="mi-h mi-h-no"><p className="t-label">{header.number}</p></div>
          <div className="mi-h mi-h-matter"><p className="t-label">{header.matter}</p></div>
          <div className="mi-h mi-h-practice"><p className="t-label">{header.practice}</p></div>
          <div className="mi-h mi-h-year"><p className="t-label">{header.year}</p></div>
          <div className="mi-h mi-h-outcome"><p className="t-label">{header.outcome}</p></div>
          <div className="mi-spacer"></div>
        </div>
        <div className="mi-list">
          {items.map((m) => (
            <a className="mi-item" href={`/matters/${m.slug}`} data-mv-category={m.category}>
              <IndexRow number={m.number} title={m.title} practice={m.category} year={m.year} outcome={m.outcome} cover={m.cover} coverAlt={m.coverAlt} arrow={arrow} />
              <div className="mi-divwrap"><div className="mi-divider"></div></div>
            </a>
          ))}
          <div className="mi-empty" data-mv-empty hidden><p className="t-body-l">{empty}</p></div>
        </div>
      </div>
    </>
  );
}
