// GENERATED from astro/src/components/sections/insights/InsightShare.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  label: string;
  copy: { label: string; copied: string; ariaLabel: string };
  links: { label: string; href: string }[];
}

export default function InsightShare({ label, copy, links }: Props) {
  return (
    <>
      <div className="ids">
        <p className="ids-label t-label">{label}</p>
        <div className="ids-buttons">
          <div className="ids-btn" data-fx="copy-link" role="button" tabIndex={0} aria-label={copy.ariaLabel}>
            <p className="ids-text t-body-s" data-copy-label>{copy.label}</p>
            <p className="ids-text ids-copied t-body-s" data-copied-label aria-live="polite">{copy.copied}</p>
          </div>
          {links.map((l) => (
            <a className="ids-btn" href={l.href} target="_blank" rel="noopener">
              <span className="ids-text t-body-s">{l.label}</span>
            </a>
          ))}
        </div>
      </div>
    </>
  );
}
