// GENERATED from astro/src/components/sections/practice/PracticeFaq.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import FaqItem from '@/components/ui/FaqItem';

interface Props {
  pill: string;
  title: string;
  items: { question: string; answer: string }[];
}

export default function PracticeFaq({ pill, title, items }: Props) {
  return (
    <>
      <section className="pfq-section">
        <div className="pfq-label">
          <Pill label={pill} border="skin" data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s;--ap-delay:0s")} />
          <h3 className="pfq-heading t-heading-h3" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>{title}</h3>
        </div>
        <div className="pfq-items">
          {items.map((f, i) => <FaqItem question={f.question} answer={f.answer} open={i === 0} />)}
        </div>
      </section>
    </>
  );
}
