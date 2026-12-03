// GENERATED from astro/src/components/chrome/ScrollMenu.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';

interface SubItem { label: string; link: string }
interface LinkItem { label: string; link: string; subLinks?: SubItem[] }

interface Props {
  logo: string;
  logoLink: string;
  links: LinkItem[];
  showAfter: number;
}

export default function ScrollMenu({ logo, logoLink, links, showAfter }: Props) {
  return (
    <>
      <div className="sm" data-fx="scroll-menu" data-show-after={String(showAfter)}>
        <div className="sm-inner">
          <div className="sm-pill">
            <div className="sm-pill-bg" aria-hidden="true" />
            <a className="sm-logo" href={logoLink}>{logo}</a>
            <button className="sm-burger" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="fidus-scroll-menu">
              <i className="sm-bar sm-bar-1" />
              <i className="sm-bar sm-bar-2" />
            </button>
          </div>
          <nav className="sm-pop" id="fidus-scroll-menu" aria-label="Menu">
            {links.map((item, i) => (
              item.subLinks && item.subLinks.length ? (
                <div className="sm-item sm-group" style={sx(`--sm-i:${i}`)}>
                  <button className="sm-sub-toggle" type="button" aria-expanded="false" aria-controls={`fidus-scroll-menu-sub-${i}`} tabIndex={-1}>
                    <span className="sm-u">{item.label}</span>
                    <svg className="sm-chev" aria-hidden="true" width="8" height="8" viewBox="0 0 8 8"><path d="M1 2.5 4 5.5 7 2.5" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  </button>
                  <div className="sm-sub" id={`fidus-scroll-menu-sub-${i}`}>
                    <div className="sm-sub-inner">
                      {item.subLinks.map((sub) => (
                        <a className="sm-u sm-sublink" href={sub.link} tabIndex={-1}>{sub.label}</a>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <a className="sm-item sm-u sm-link" href={item.link} tabIndex={-1} style={sx(`--sm-i:${i}`)}>{item.label}</a>
              )
            ))}
          </nav>
        </div>
      </div>
    </>
  );
}
