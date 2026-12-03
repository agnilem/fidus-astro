// GENERATED from astro/src/components/sections/insights/InsightsGrid.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import ArticleCard from '@/components/ui/ArticleCard';
import LoadMore from '@/components/ui/LoadMore';
import InsightsNewsletterCard from '@/components/sections/insights/InsightsNewsletterCard';

interface Item {
  href: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  cover: string;
  coverAlt?: string;
}

interface Props {
  id: string;
  items: Item[];
  pageSize: number;
  card: { readLabel: string; arrow: string };
  newsletter: { title: string; description: string; emailLabel: string; button: string };
  loadMore: { label: string; loadingLabel: string };
  empty: string;
}

export default function InsightsGrid({ id, items, pageSize, card, newsletter, loadMore, empty }: Props) {
  return (
    <>
      <div className="ig">
        <div className="ig-grid" id={id} data-fx="load-more" data-page-size={pageSize}>
          {items.map((it, i) => (
            <a className="ig-folder" href={it.href} data-lm-item data-category={it.category} hidden={i >= pageSize}>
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
          <InsightsNewsletterCard {...newsletter} />
          <div className="ig-more">
            <LoadMore label={loadMore.label} loadingLabel={loadMore.loadingLabel} hidden={items.length <= pageSize} />
          </div>
          <div className="ig-empty" data-lm-empty hidden>
            <p className="ig-empty-text t-body-l">{empty}</p>
          </div>
        </div>
      </div>
    </>
  );
}
