// GENERATED from astro/src/components/chrome/SiteFooter.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import linkedin from '@/icons/linkedin-svg';
import x from '@/icons/x-svg';
import threads from '@/icons/threads-svg';

interface Link { label: string; href: string }
interface Office { city: string; phone: string }
interface Social { label: string; href: string; icon: string }

interface Props {
  logo: string;
  logoHref: string;
  about: string;
  navTitle: string;
  navLabel: string;
  nav: Link[];
  officesTitle: string;
  offices: Office[];
  email: string;
  emailHref: string;
  socials: Social[];
  copyright: string;
  legal: Link[];
  texture: string;
  textureAlt: string;
}

export default function SiteFooter({ logo, logoHref, about, navTitle, navLabel, nav, officesTitle, offices, email, emailHref, socials, copyright, legal, texture, textureAlt }: Props) {
  const icons: Record<string, string> = { linkedin, x, threads };

  return (
    <>
      <footer className="ft">
        <img className="ft-texture" src={texture} alt={textureAlt} width="1536" height="864" loading="lazy" decoding="async" />
        <div className="ft-panel">
          <div className="ft-cols">
            <div className="ft-brand">
              <p className="ft-logo"><a className="ft-logo-link" href={logoHref}>{logo}</a></p>
              <div className="ft-about">
                <p className="ft-about-text t-body-m">{about}</p>
              </div>
            </div>
            <nav className="ft-nav" aria-label={navLabel}>
              <p className="ft-title t-body-m">{navTitle}</p>
              {nav.map((l) => (
                <p className="ft-nav-item t-body-m"><a className="ft-link" href={l.href}>{l.label}</a></p>
              ))}
            </nav>
            <div className="ft-offices">
              <p className="ft-title t-body-m">{officesTitle}</p>
              {offices.map((o) => (
                <p className="ft-office t-body-m">{o.city}<br />{o.phone}</p>
              ))}
            </div>
          </div>
          <div className="ft-email-row">
            <h2 className="ft-email t-heading-h2"><a className="ft-link" href={emailHref}>{email}</a></h2>
            <div className="ft-social">
              {socials.map((s) => (
                <a className="ft-social-link" href={s.href} target="_blank" rel="noopener" aria-label={s.label}>
                  <span className="ft-icon" dangerouslySetInnerHTML={{ __html: icons[s.icon] }} />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="ft-bottom">
          <p className="ft-copy t-body-s">{copyright}</p>
          <div className="ft-legal">
            {legal.map((l) => (
              <p className="ft-legal-item t-body-s"><a className="ft-link" href={l.href}>{l.label}</a></p>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
