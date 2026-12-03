// GENERATED from astro/src/components/sections/insights/InsightMoreCard.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Button from '@/components/ui/Button';

interface Props {
  title: string;
  description: string;
  button: { label: string; href: string };
}

export default function InsightMoreCard({ title, description, button }: Props) {
  return (
    <>
      <div className="idm">
        <div className="idm-copy">
          <h3 className="idm-title t-heading-h3">{title}</h3>
          <p className="idm-desc t-body-l">{description}</p>
        </div>
        <Button label={button.label} href={button.href} variant="light" />
      </div>
    </>
  );
}
