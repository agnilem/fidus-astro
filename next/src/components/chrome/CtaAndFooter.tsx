// GENERATED from astro/src/components/chrome/CtaAndFooter.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import ContactCta from '@/components/chrome/ContactCta';
import SiteFooter from '@/components/chrome/SiteFooter';

interface Props {
  cta: boolean;
  ctaCopy: any;
  footer: any;
}

export default function CtaAndFooter({ cta, ctaCopy, footer }: Props) {
  const texture = '/assets/zpm4WCzm8jdUHP558vqgCf7GI8.webp';

  return (
    <>
      <div className="cf">
        <img className="cf-texture" src={texture} alt={ctaCopy.textureAlt} width="1536" height="864" loading="lazy" decoding="async" />
        <div className="cf-overlay" />
        {cta && (
          <ContactCta pill={ctaCopy.pill} heading={ctaCopy.heading} emailIntro={ctaCopy.emailIntro} emailLabel={ctaCopy.emailLabel} emailHref={ctaCopy.emailHref} tabLabel={ctaCopy.tabLabel} form={ctaCopy.form} />
        )}
        <SiteFooter {...footer} texture={texture} textureAlt={ctaCopy.textureAlt} />
      </div>
    </>
  );
}
