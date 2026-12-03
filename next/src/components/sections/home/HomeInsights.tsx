// GENERATED from astro/src/components/sections/home/HomeInsights.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import ArticleCard from '@/components/ui/ArticleCard';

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
  pill: string;
  heading: string[];
  readLabel: string;
  arrow: string;
  items: Item[];
}

export default function HomeInsights({ pill, heading, readLabel, arrow, items }: Props) {
  return (
    <>
      <section className="hi" id="insights">
        <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
        <div className="hi-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h2 className="hi-h2 t-heading-h2">{heading[0]}</h2>
          <h2 className="hi-h2 hi-soft t-heading-h2">{heading[1]}</h2>
        </div>
        <div className="hi-grid">
          {items.map((it) => (
            <a className="hi-item" href={it.href} data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s")}>
              <ArticleCard
                category={it.category}
                readTime={it.readTime}
                title={it.title}
                excerpt={it.excerpt}
                cover={it.cover}
                coverAlt={it.coverAlt}
                readLabel={readLabel}
                arrow={arrow}
              />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
