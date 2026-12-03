// GENERATED from astro/src/components/sections/insights/InsightRelated.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import ArticleCard from '@/components/ui/ArticleCard';
import InsightMoreCard from '@/components/sections/insights/InsightMoreCard';

interface Props {
  heading: string;
  items: { href: string; category: string; readTime: string; title: string; excerpt: string; cover: string; coverAlt?: string }[];
  card: { readLabel: string; arrow: string };
  more: { title: string; description: string; button: { label: string; href: string } };
}

export default function InsightRelated({ heading, items, card, more }: Props) {
  return (
    <>
      <section className="idr">
        <div className="idr-head"><h3 className="idr-heading t-heading-h3">{heading}</h3></div>
        <div className="idr-list">
          {items.map((it) => (
            <a className="idr-article" href={it.href}>
              <ArticleCard
                category={it.category}
                readTime={it.readTime}
                title={it.title}
                excerpt={it.excerpt}
                cover={it.cover}
                coverAlt={it.coverAlt}
                readLabel={card.readLabel}
                arrow={card.arrow}
              />
            </a>
          ))}
          <InsightMoreCard {...more} />
        </div>
      </section>
    </>
  );
}
