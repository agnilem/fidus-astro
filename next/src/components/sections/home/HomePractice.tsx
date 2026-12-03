// GENERATED from astro/src/components/sections/home/HomePractice.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { sx } from '@/lib/sx';
import Pill from '@/components/ui/Pill';
import PracticeFolder from '@/components/ui/PracticeFolder';

interface Props {
  pill: string;
  heading: string[];
  folder: { tabs: any[] };
}

export default function HomePractice({ pill, heading, folder }: Props) {
  return (
    <>
      <section className="hp" id="practice">
        <Pill label={pill} data-fx="appear" style={sx("--ap-y:20px;--ap-dur:0.7s")} />
        <div className="hp-heading" data-fx="appear" style={sx("--ap-y:32px;--ap-dur:0.9s;--ap-delay:0.08s")}>
          <h2 className="hp-h2 t-heading-h2">{heading[0]}</h2>
          <h2 className="hp-h2 hp-soft t-heading-h2">{heading[1]}</h2>
        </div>
        <div className="hp-folder" data-fx="appear" style={sx("--ap-y:48px;--ap-dur:0.9s;--ap-delay:0.1s")}>
          <PracticeFolder tabs={folder.tabs} />
        </div>
      </section>
    </>
  );
}
