// GENERATED from astro/src/components/ui/CaseIndex.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Item { number: string; title: string; href: string }

interface Props {
  label: string;
  items: Item[];
}

export default function CaseIndex({ label, items }: Props) {
  return (
    <>
      <div className="ci-index" data-fx="case-index">
        <p className="ci-label t-label">{label}</p>
        {items.map((item, i) => (
          <a className={cx(['ci-item', i === 0 && 'is-active'])} href={item.href} data-ci-target={item.href.split('#')[1]}>
            <span className="ci-dot"></span>
            <span className="ci-number t-label">{item.number}</span>
            <span className="ci-title t-body-s">{item.title}</span>
          </a>
        ))}
      </div>
    </>
  );
}
