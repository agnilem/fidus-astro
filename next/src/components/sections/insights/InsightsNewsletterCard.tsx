// GENERATED from astro/src/components/sections/insights/InsightsNewsletterCard.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Button from '@/components/ui/Button';

interface Props {
  title: string;
  description: string;
  emailLabel: string;
  button: string;
}

export default function InsightsNewsletterCard({ title, description, emailLabel, button }: Props) {
  return (
    <>
      <div className="inl">
        <div className="inl-copy">
          <h3 className="inl-title t-heading-h3">{title}</h3>
          <p className="inl-desc t-body-l">{description}</p>
        </div>
        <div className="inl-foot">
          <div className="inl-field">
            <p className="inl-label t-body-m">{emailLabel}</p>
            <div className="inl-line"></div>
          </div>
          <Button label={button} variant="light" />
        </div>
      </div>
    </>
  );
}
