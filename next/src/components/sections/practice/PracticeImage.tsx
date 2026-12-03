// GENERATED from astro/src/components/sections/practice/PracticeImage.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';

interface Props {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export default function PracticeImage({ src, alt, width, height }: Props) {
  return (
    <>
      <section className="pim-section">
        <div className="pim-cover" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0s")}>
          <img className="pim-img" src={src} alt={alt} width={width} height={height} loading="eager" decoding="async" />
        </div>
      </section>
    </>
  );
}
