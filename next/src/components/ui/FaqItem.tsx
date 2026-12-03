// GENERATED from astro/src/components/ui/FaqItem.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';

interface Props {
  question: string;
  answer: string;
  open?: boolean;
  className?: string;
}

export default function FaqItem({ question, answer, open = false, className: cls }: Props) {
  return (
    <>
      <div className={cx(['fq', open && 'is-open', cls])} data-fx="faq">
        <button className="fq-row" type="button" aria-expanded={open ? 'true' : 'false'}>
          <span className="fq-q t-heading-h5">{question}</span>
          <span className="fq-icon" aria-hidden="true">
            <span className="fq-bar fq-bar-h"></span>
            <span className="fq-bar fq-bar-v"></span>
          </span>
        </button>
        <div className="fq-answer">
          <div className="fq-inner">
            <p className="fq-a t-body-m">{answer}</p>
          </div>
        </div>
        <div className="fq-divider"></div>
      </div>
    </>
  );
}
