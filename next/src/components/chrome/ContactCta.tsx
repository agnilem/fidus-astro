// GENERATED from astro/src/components/chrome/ContactCta.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import SubmitButton from '@/components/ui/SubmitButton';
import tab from '@/icons/form-tab-svg';

interface FormCopy { action?: string; name: string; email: string; message: string; consent: string; submit: string; sending: string; success: string; error: string }

interface Props {
  pill: string;
  heading: string[];
  emailIntro: string;
  emailLabel: string;
  emailHref: string;
  tabLabel: string;
  form: FormCopy;
}

export default function ContactCta({ pill, heading, emailIntro, emailLabel, emailHref, tabLabel, form }: Props) {
  return (
    <>
      <section className="ctc" id="contact">
        <div className="ctc-content">
          <div className="ctc-pitch" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s")}>
            <Pill label={pill} border="muted" tone="light" />
            <h2 className="ctc-heading t-heading-h2">
              {heading.map((line) => (
                <span className="ctc-line">{line}</span>
              ))}
            </h2>
            <div className="ctc-email">
              <p className="ctc-intro t-body-m">{emailIntro}</p>
              <a className="ctc-email-link" href={emailHref} target="_blank" rel="noopener">
                <span className="ctc-email-text t-body-l">{emailLabel}</span>
              </a>
            </div>
          </div>
          <div className="ctc-folder" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:1s;--ap-delay:0.15s")}>
            <span className="ctc-tab" dangerouslySetInnerHTML={{ __html: tab }} />
            <div className="ctc-body">
              <form className="ctc-form" data-fx="form" method="post" data-action={form.action ?? ''}>
                <div className="ctc-row">
                  <div className="ctc-field">
                    <input className="ctc-input" type="text" name="name" placeholder={form.name} aria-label={form.name} autoComplete="name" required />
                  </div>
                  <div className="ctc-field">
                    <input className="ctc-input" type="email" name="email" placeholder={form.email} aria-label={form.email} autoComplete="email" required />
                  </div>
                </div>
                <div className="ctc-field ctc-field-area">
                  <textarea className="ctc-input ctc-area" name="message" placeholder={form.message} aria-label={form.message} />
                </div>
                <div className="ctc-send">
                  <label className="ctc-consent">
                    <input className="ctc-check" type="checkbox" name="consent" required />
                    <span className="ctc-consent-text t-body-s">{form.consent}</span>
                  </label>
                  <SubmitButton label={form.submit} sending={form.sending} success={form.success} error={form.error} />
                </div>
              </form>
            </div>
            <p className="ctc-tab-label t-body-s">{tabLabel}</p>
          </div>
        </div>
      </section>
    </>
  );
}
