// GENERATED from astro/src/components/sections/matters/MatterCover.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  src: string;
  alt: string;
}

export default function MatterCover({ src, alt }: Props) {
  return (
    <>
      <section className="mcv-cover">
        <div className="mcv-frame">
          <img src={src} alt={alt} width="1000" height="750" loading="eager" decoding="async" fetchPriority="high" />
        </div>
      </section>
    </>
  );
}
