// GENERATED from astro/src/components/ui/ArticleIndex.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  label: string;
  items: { title: string; href: string }[];
  className?: string;
}

export default function ArticleIndex({ label, items, className: cls }: Props) {
  return (
    <>
      <nav className={cx(['ai', cls])} data-fx="article-index" aria-label={label}>
        <p className="ai-label t-label">{label}</p>
        {items.map((it, i) => (
          <a className="ai-item" href={it.href} aria-current={i === 0 ? 'true' : undefined}>
            <span className="ai-dot" aria-hidden="true"></span>
            <span className="ai-title t-body-s">{it.title}</span>
          </a>
        ))}
      </nav>
    </>
  );
}
