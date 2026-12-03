// GENERATED from astro/src/components/ui/IndexRow.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  number: string;
  title: string;
  practice: string;
  year: string;
  outcome: string;
  cover?: string;
  coverAlt?: string;
  arrow: string;
}

export default function IndexRow({ number, title, practice, year, outcome, cover, coverAlt = '', arrow }: Props) {
  return (
    <>
      <div className="ir-row">
        <div className="ir-no"><p className="t-body-s">{number}</p></div>
        <div className="ir-matter"><h4 className="ir-title">{title}</h4></div>
        <div className="ir-practice"><p className="t-body-m">{practice}</p></div>
        <div className="ir-year"><p className="t-body-m">{year}</p></div>
        <div className="ir-outcome"><p className="t-body-m">{outcome}</p></div>
        <div className="ir-right">
          <div className="ir-thumb">{cover && <img src={cover} alt={coverAlt} width="1000" height="750" loading="lazy" decoding="async" />}</div>
          <div className="ir-arrow"><p className="t-body-m">{arrow}</p></div>
        </div>
      </div>
    </>
  );
}
