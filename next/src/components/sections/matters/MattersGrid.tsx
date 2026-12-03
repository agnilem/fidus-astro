// GENERATED from astro/src/components/sections/matters/MattersGrid.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import MatterFolder from '@/components/ui/MatterFolder';

interface Item {
  slug: string; number: string; title: string; category: string; sector: string;
  resultValue: string; resultLabel: string; cover: string; coverAlt: string;
}

interface Props {
  items: Item[];
  prefix: string;
  empty: string;
}

export default function MattersGrid({ items, prefix, empty }: Props) {
  return (
    <>
      <div className="mg-list" data-mv-panel="grid">
        <div className="mg-grid">
          {items.map((m, i) => (
            <div className="mg-cell" data-mv-category={m.category}>
              <MatterFolder {...m} prefix={prefix} variant="list" lazy={i > 2} />
            </div>
          ))}
          <div className="mg-empty" data-mv-empty hidden><p className="t-body-l">{empty}</p></div>
        </div>
      </div>
    </>
  );
}
