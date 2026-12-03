// GENERATED from astro/src/components/sections/about/AboutCover.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';

interface Props { src: string; alt: string; width: number; height: number }

export default function AboutCover({ src, alt, width, height }: Props) {
  return (
    <>
      <section className="acv">
        <div className="acv-cover" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0s")}>
          <img className="acv-img" src={src} alt={alt} width={width} height={height} decoding="async" fetchPriority="high" />
        </div>
      </section>
    </>
  );
}
