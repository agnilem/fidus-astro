// GENERATED from astro/src/components/ui/ArticleCard.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import tab from '@/icons/article-tab-svg';

interface Props {
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  cover: string;
  coverAlt?: string;
  readLabel: string;
  arrow: string;
  className?: string;
}

export default function ArticleCard({ category, readTime, title, excerpt, cover, coverAlt = '', readLabel, arrow, className: cls }: Props) {
  return (
    <>
      <div className={cx(['ac', cls])}>
        <span className="ac-tab" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tab }} />
        <div className="ac-body">
          <div className="ac-cover">
            <img className="ac-img" src={cover} alt={coverAlt} width="1280" height="960" loading="lazy" decoding="async" />
          </div>
          <div className="ac-content">
            <div className="ac-text">
              <h4 className="ac-title t-heading-h4">{title}</h4>
              <p className="ac-excerpt t-body-m">{excerpt}</p>
            </div>
            <div className="ac-read">
              <p className="ac-read-label t-button">{readLabel}</p>
              <div className="ac-arrow-box">
                <div className="ac-fill"></div>
                <p className="ac-arrow t-button" aria-hidden="true">{arrow}</p>
              </div>
            </div>
          </div>
        </div>
        <div className="ac-tab-label">
          <p className="ac-meta t-body-s">{category}</p>
          <p className="ac-meta t-body-s" aria-hidden="true">·</p>
          <p className="ac-meta t-body-s">{readTime}</p>
        </div>
      </div>
    </>
  );
}
