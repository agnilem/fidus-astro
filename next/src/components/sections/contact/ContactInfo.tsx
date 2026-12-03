// GENERATED from astro/src/components/sections/contact/ContactInfo.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  details: { label: string; value: string }[];
  next: { title: string; steps: string[] };
}

export default function ContactInfo({ details, next }: Props) {
  return (
    <>
      <div className="cin">
        <div className="cin-details">
          {details.map((d, i) => (
            <>
              {i > 0 && <div className="cin-line" />}
              <div className="cin-detail">
                <p className="cin-label t-label">{d.label}</p>
                <h4 className="cin-value t-heading-h4">{d.value}</h4>
              </div>
            </>
          ))}
        </div>
        <div className="cin-next">
          <h4 className="cin-next-title t-heading-h4">{next.title}</h4>
          {next.steps.map((s, i) => (
            <div className="cin-step">
              <div className="cin-ring"><p className="cin-digit t-label">{i + 1}</p></div>
              <p className="cin-step-text t-body-m">{s}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
