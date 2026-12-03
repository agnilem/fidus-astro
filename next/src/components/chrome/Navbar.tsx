// GENERATED from astro/src/components/chrome/Navbar.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Link { label: string; href: string }

interface Props {
  logo: string;
  logoHref: string;
  label: string;
  links: Link[];
  /** Current path, for the "current" link colour. */
  current?: string;
}

export default function Navbar({ logo, logoHref, label, links, current = '' }: Props) {
  const isCurrent = (href: string) => !href.includes('#') && href === current;

  return (
    <>
      <div className="nb">
        <nav className="nb-nav" aria-label={label} data-fx="navbar" data-open="false">
          <div className="nb-bar">
            <p className="nb-logo"><a className="nb-logo-link" href={logoHref}>{logo}</a></p>
            <button className="nb-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nb-links">
              <span className="nb-line nb-line-top" />
              <span className="nb-line nb-line-bottom" />
            </button>
          </div>
          <div className="nb-links" id="nb-links">
            {links.map((l) => (
              <p className="nb-item t-label">
                <a className={cx(['nb-link', isCurrent(l.href) && 'is-current'])} href={l.href} aria-current={isCurrent(l.href) ? 'page' : undefined}>{l.label}</a>
              </p>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
