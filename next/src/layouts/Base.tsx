import site from '@/content/site.json';
import Navbar from '@/components/chrome/Navbar';
import CtaAndFooter from '@/components/chrome/CtaAndFooter';
import ScrollMenu from '@/components/chrome/ScrollMenu';
import StoreBadge from '@/components/chrome/StoreBadge';
import GoogleAnalytics from '@/components/chrome/GoogleAnalytics';
import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';

/**
 * Hand-written counterpart of astro/src/layouts/Base.astro: same props, same
 * markup. Head tags are rendered here and React hoists them into <head>, so
 * each page sets its own title, description and canonical exactly as Astro does.
 * Next adds the charset and viewport meta itself.
 */
const SITE = process.env.NEXT_PUBLIC_SITE_URL || 'https://fidus-next.startfrom.co';

interface Props {
  /** The page path (the generator passes it). Also the key into site.json "seo". */
  route?: string;
  noindex?: boolean;
  title?: string;
  description?: string;
  image?: string;
  /** Framer "Show CTA" (JWwqdWxSH): the Contact section above the footer. */
  cta?: boolean;
  /** Page frame fill when it is not the Bg token (Funds and Matter use #FFFFFF in Framer). */
  fill?: string;
  children?: React.ReactNode;
}
type Seo = { title: string; description: string; image: string; noindex?: boolean };

export default function Base(props: Props) {
  const { route = '/', cta = true, fill, children } = props;
  const seoMap = site.seo as Record<string, Seo>;
  const seo = seoMap[route] ?? seoMap['/'];
  const title = props.title ?? seo.title;
  const description = props.description ?? seo.description;
  const image = props.image ?? seo.image;
  const noindex = props.noindex ?? seo.noindex ?? false;
  const ld = site.jsonLd as Record<string, string>;
  const jsonLd = [ld.site, ld[route]].filter(Boolean).map((s) => s.replace(/</g, '\\u003c'));
  const canonical = new URL(route, SITE).href;
  const ogImage = new URL(image, SITE).href;
  const analytics = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === 'true';
  const chrome = site.chrome;
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <link rel="icon" type="image/png" href="/favicon.png" />
      <link rel="preload" href="/fonts/manrope-latin.woff2" as="font" type="font/woff2" crossOrigin="" />
      <link rel="preload" href="/fonts/geist-400.woff2" as="font" type="font/woff2" crossOrigin="" />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />
      <meta name="robots" content={noindex ? 'noindex' : 'max-image-preview:large'} />
      {jsonLd.map((s, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: s }} />)}
      <div className="base-root">
        <Navbar logo={chrome.navbar.logo} logoHref={chrome.navbar.logoHref} label={chrome.navbar.label} links={chrome.navbar.links} current={route} />
        <main className="base-main" style={fill ? { backgroundColor: fill } : undefined}>{children}</main>
        <CtaAndFooter cta={cta} ctaCopy={chrome.cta} footer={chrome.footer} />
        <ScrollMenu logo={chrome.scrollMenu.logo} logoLink={chrome.scrollMenu.logoLink} links={chrome.scrollMenu.links} showAfter={chrome.scrollMenu.showAfter} />
      </div>
      <StoreBadge />
      {analytics && <Analytics />}
      {analytics && <SpeedInsights />}
      <GoogleAnalytics />
    </>
  );
}
