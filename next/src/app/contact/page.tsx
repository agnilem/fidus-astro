// GENERATED from astro/src/pages/contact.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import site from '@/content/site.json';
import IntroHero from '@/components/sections/about/IntroHero';
import ContactMain from '@/components/sections/contact/ContactMain';
import ContactInfo from '@/components/sections/contact/ContactInfo';
import ContactForm from '@/components/sections/contact/ContactForm';
import OfficesGrid from '@/components/sections/about/OfficesGrid';

export default function Contact() {
  const c = site.contact;
  const f = c.form;

  return (
    <>
      <Base route="/contact" cta={false}>
        <IntroHero headline={c.hero.headline} headlineSoft={c.hero.headlineSoft} lead={c.hero.lead} />
        <ContactMain>
          <ContactInfo details={c.details} next={c.next} />
          <ContactForm tab={f.tab} action={f.action} fields={f.fields} topic={f.topic} message={f.message} consent={f.consent} note={f.note} submit={f.submit} noscript={f.noscript} />
        </ContactMain>
        <OfficesGrid pill={c.offices.pill} heading={c.offices.heading} items={c.offices.items} bottom={120} />
      </Base>
    </>
  );
}
