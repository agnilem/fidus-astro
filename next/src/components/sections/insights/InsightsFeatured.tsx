// GENERATED from astro/src/components/sections/insights/InsightsFeatured.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Button from '@/components/ui/Button';
import tab from '@/icons/article-tab-svg';

interface Props {
  href: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  author: string;
  date: string;
  cover: string;
  coverAlt?: string;
  avatar: { src: string; alt: string };
  readLabel: string;
}

export default function InsightsFeatured({ href, title, excerpt, category, readTime, author, date, cover, coverAlt = '', avatar, readLabel }: Props) {
  return (
    <>
      <div className="ift">
        <a className="ift-article" href={href}>
          <span className="ift-tab" aria-hidden="true" dangerouslySetInnerHTML={{ __html: tab }} />
          <div className="ift-body">
            <div className="ift-cover">
              <img className="ift-img" src={cover} alt={coverAlt} width="1280" height="960" decoding="async" />
            </div>
            <div className="ift-col">
              <div className="ift-head">
                <h2 className="ift-title ift-title-d t-heading-h2">{title}</h2>
                <h3 className="ift-title ift-title-t t-heading-h3">{title}</h3>
                <h4 className="ift-title ift-title-p t-heading-h4">{title}</h4>
                <p className="ift-excerpt t-body-l">{excerpt}</p>
              </div>
              <div className="ift-foot">
                <div className="ift-author">
                  <img className="ift-avatar" src={avatar.src} alt={avatar.alt} width="44" height="44" decoding="async" />
                  <div className="ift-name">
                    <p className="ift-author-name t-body-m">{author}</p>
                    <p className="ift-date t-body-s">{date}</p>
                  </div>
                </div>
                <Button label={readLabel} variant="primary" asSpan />
              </div>
            </div>
          </div>
          <div className="ift-tab-label">
            <p className="ift-meta t-body-s">{category}</p>
            <p className="ift-meta t-body-s" aria-hidden="true">·</p>
            <p className="ift-meta t-body-s">{readTime}</p>
          </div>
        </a>
      </div>
    </>
  );
}
