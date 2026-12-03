// GENERATED from astro/src/components/sections/practice/PracticeRelated.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Button from '@/components/ui/Button';
import MatterFolder from '@/components/ui/MatterFolder';

interface Matter {
  slug: string;
  number: string;
  title: string;
  category: string;
  sector: string;
  resultValue: string;
  resultLabel: string;
  cover: string;
  coverAlt: string;
}

interface Props {
  title: string;
  button: { label: string; href: string };
  prefix: string;
  matters: Matter[];
}

export default function PracticeRelated({ title, button, prefix, matters }: Props) {
  return (
    <>
      <section className="prm-section">
        <div className="prm-head">
          <h3 className="prm-heading t-heading-h3" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>{title}</h3>
          <Button label={button.label} href={button.href} variant="outline" />
        </div>
        <div className="prm-grid">
          {matters.map((m) => (
            <MatterFolder {...m} prefix={prefix} variant="practice" appear="--ap-y:48px;--ap-dur:0.9s;--ap-delay:0s" />
          ))}
        </div>
      </section>
    </>
  );
}
