// GENERATED from astro/src/components/sections/home/HomeHeroStage.astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import { cx } from '@/lib/cx';
import { sx } from '@/lib/sx';

interface File {
  label: string;
  title: string;
  signature: string;
  signer: string;
  date: string;
}

interface Props {
  image: string;
  imageAlt: string;
  files: File[];
}

export default function HomeHeroStage({ image, imageAlt, files }: Props) {
  const poses = [
    { cls: 'hs-file-a', file: '--ap-y:-140px;--hs-r0:-8deg;--ap-dur:1.1s;--ap-delay:0.5s', sig: '--ap-x:-24px;--ap-dur:1s;--ap-delay:1.5s', line: '--ap-dur:1s;--ap-delay:1.5s' },
    { cls: 'hs-file-b', file: '--ap-y:-160px;--hs-r0:7deg;--ap-dur:1.1s;--ap-delay:0.8s', sig: '--ap-x:-24px;--ap-dur:1s;--ap-delay:1.8s', line: '--ap-dur:1s;--ap-delay:1.8s' },
  ];

  return (
    <>
      <div className="hs">
        <img className="hs-img" src={image} alt={imageAlt} width="1536" height="864" decoding="async" fetchPriority="high" />
        <div className="hs-inner">
          {files.map((f, i) => (
            <div className={cx(['hs-file', poses[i].cls])} data-fx="appear" data-appear="mount" style={sx(poses[i].file)}>
              <svg className="hs-tab" viewBox="0 0 178 34" width="178" height="34" aria-hidden="true"><path d="M0 16C0 5.333 5.333 0 16 0H150C162 0 164 34 178 34H0Z" /></svg>
              <div className="hs-body">
                <h4 className="hs-title t-heading-h4">{f.title}</h4>
                <div className="hs-line hs-line-1"></div>
                <div className="hs-line hs-line-2"></div>
                <div className="hs-line hs-line-3"></div>
                <p className="hs-sig" data-fx="appear" data-appear="mount" style={sx(poses[i].sig)}>{f.signature}</p>
                <div className="hs-sigline" data-fx="appear" data-appear="mount" style={sx(poses[i].line)}></div>
                <p className="hs-meta hs-signer">{f.signer}</p>
                <p className="hs-meta hs-date">{f.date}</p>
              </div>
              <p className="hs-label t-label">{f.label}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
