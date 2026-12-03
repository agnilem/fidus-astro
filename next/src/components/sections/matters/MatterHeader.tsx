// GENERATED from astro/src/components/sections/matters/MatterHeader.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.


interface Props {
  prefix: string;
  number: string;
  title: string;
}

export default function MatterHeader({ prefix, number, title }: Props) {
  return (
    <>
      <section className="mhd-header">
        <div className="mhd-pill t-label"><p>{prefix}</p><p>{number}</p></div>
        <div className="mhd-titlewrap"><h1 className="mhd-title t-heading-h1">{title}</h1></div>
      </section>
    </>
  );
}
