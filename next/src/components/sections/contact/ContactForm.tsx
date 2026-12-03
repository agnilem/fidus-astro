// GENERATED from astro/src/components/sections/contact/ContactForm.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import SubmitButton from '@/components/ui/SubmitButton';

interface Field { name: string; placeholder: string; type: string; required: boolean; autocomplete?: string }

interface Props {
  tab: string;
  action?: string;
  fields: { name: Field; email: Field; company: Field; phone: Field };
  topic: { label: string; name: string; options: string[]; checked: string };
  message: { label: string; name: string; placeholder: string; required: boolean };
  consent: { name: string; label: string; required: boolean };
  note: string;
  submit: { label: string; sending: string; success: string; error: string };
  noscript: string;
}

export default function ContactForm({ tab, action = '', fields, topic, message, consent, note, submit, noscript }: Props) {
  const pairs = [[fields.name, fields.email], [fields.company, fields.phone]];

  return (
    <>
      <div className="cfm">
        <div className="cfm-tab">
          <svg className="cfm-tab-shape" viewBox="0 0 178 34" preserveAspectRatio="none" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" fill="var(--card)" /></svg>
          <p className="cfm-tab-label t-body-s">{tab}</p>
        </div>
        <div className="cfm-body">
          <form className="cfm-form" method="post" data-fx="form" data-action={action}>
            {pairs.map((pair) => (
              <div className="cfm-pair">
                {pair.map((f) => (
                  <div className="cfm-input">
                    <input className="cfm-field" type={f.type} name={f.name} placeholder={f.placeholder} aria-label={f.placeholder} required={f.required} autoComplete={f.autocomplete} />
                  </div>
                ))}
              </div>
            ))}
            <div className="cfm-topic">
              <p className="cfm-topic-label t-label">{topic.label}</p>
              <div className="cfm-chips" role="radiogroup" aria-label={topic.label}>
                {topic.options.map((o) => (
                  <label className="cfm-chip">
                    <input className="cfm-radio" type="radio" name={topic.name} value={o} checked={o === topic.checked} />
                    <span className="cfm-chip-label t-body-s">{o}</span>
                  </label>
                ))}
              </div>
            </div>
            <div className="cfm-message">
              <label className="cfm-message-label t-body-m" htmlFor="cfm-message">{message.label}</label>
              <div className="cfm-area">
                <textarea className="cfm-textarea" id="cfm-message" name={message.name} placeholder={message.placeholder} required={message.required} />
              </div>
            </div>
            <div className="cfm-send-row">
              <div className="cfm-consent-col">
                <label className="cfm-consent">
                  <input className="cfm-check" type="checkbox" name={consent.name} required={consent.required} />
                  <span className="cfm-consent-text t-body-s">{consent.label}</span>
                </label>
                <p className="cfm-note t-body-s">{note}</p>
              </div>
              <SubmitButton label={submit.label} sending={submit.sending} success={submit.success} error={submit.error} />
            </div>
            <input className="cfm-guard" name="form-noscript" required pattern="(?!)" tabIndex={-1} aria-label={noscript} title={noscript} />
          </form>
        </div>
      </div>
    </>
  );
}
