// GENERATED from astro/src/components/chrome/StoreBadge.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { STORE } from '@/lib/links';

export default function StoreBadge() {
  return (
    <>
      {STORE.show && <a className="store" href={STORE.href} target="_blank" rel="noopener"><span className="store-label t-label">{STORE.label}</span></a>}
    </>
  );
}
