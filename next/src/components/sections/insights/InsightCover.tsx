// GENERATED from astro/src/components/sections/insights/InsightCover.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  src: string;
  alt?: string;
}

export default function InsightCover({ src, alt = '' }: Props) {
  return (
    <>
      <section className="idc">
        <div className="idc-frame">
          <img className="idc-img" src={src} alt={alt} width="1280" height="960" decoding="async" fetchPriority="high" />
        </div>
      </section>
    </>
  );
}
