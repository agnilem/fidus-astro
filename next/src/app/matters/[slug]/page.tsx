// GENERATED from astro/src/pages/matters/[slug].astro by tools/astro-to-next.mjs. Edit the Astro file, then regenerate.
import Base from '@/layouts/Base';
import MatterHeader from '@/components/sections/matters/MatterHeader';
import MatterCover from '@/components/sections/matters/MatterCover';
import MatterFacts from '@/components/sections/matters/MatterFacts';
import MatterStory from '@/components/sections/matters/MatterStory';
import MatterOutcome from '@/components/sections/matters/MatterOutcome';
import MatterTimeline from '@/components/sections/matters/MatterTimeline';
import MatterVoice from '@/components/sections/matters/MatterVoice';
import MatterTeam from '@/components/sections/matters/MatterTeam';
import MatterNext from '@/components/sections/matters/MatterNext';
import site from '@/content/site.json';
import { getMatters, getLawyers, type Matter, type Lawyer } from '@/lib/content';

interface Props { entry: Matter; next: Matter; team: Lawyer[] }

async function getStaticPaths() {
  const matters = await getMatters();
  const lawyers = await getLawyers();
  return matters.map((entry, i) => ({
    params: { slug: entry.data.slug },
    props: {
      entry,
      next: matters[(i + 1) % matters.length],
      team: lawyers.filter((l) => entry.data.matter_team.includes(l.data.slug)),
    },
  }));
}

export async function generateStaticParams() {
  return (await getStaticPaths()).map((p) => p.params);
}


export default async function Slug({ params }: { params: Promise<{ slug: string }> }) {
  const { slug: requested } = await params;
  const slug = requested;
  const { entry, next, team } = ((await getStaticPaths()).find((p) => p.params.slug === requested)!.props) as any;
  const m = entry.data;
  const n = next.data;
  const copy = site.matter;
  const texts: Record<string, string> = { situation: m.the_situation, 'what-we-did': m.what_we_did, outcome: m.the_outcome };

  return (
    <>
      <Base route={`/matters/${slug}`} title={copy.seo.title} description={copy.seo.description} fill="#FFFFFF">
        <MatterHeader prefix={copy.pillPrefix} number={m.number} title={m.title} />
        <MatterCover src={m.cover} alt={m.cover_alt} />
        <MatterFacts
          facts={[
            { label: copy.facts.client, value: m.client },
            { label: copy.facts.sector, value: m.sector },
            { label: copy.facts.value, value: m.result_value },
            { label: copy.facts.duration, value: m.duration_days },
            { label: copy.facts.team, value: m.team_summary },
          ]}
        />
        <MatterStory indexLabel={copy.caseIndexLabel} parts={copy.sections.map((s) => ({ ...s, text: texts[s.id] }))} />
        <MatterOutcome
          title={copy.outcomeTitle}
          pill={copy.outcomePill}
          metrics={[
            { value: m.metric_1_value, label: m.metric_1_label },
            { value: m.metric_2_value, label: m.metric_2_label },
            { value: m.metric_3_value, label: m.metric_3_label },
            { value: m.metric_4_value, label: m.metric_4_label },
          ]}
        />
        <MatterTimeline
          title={copy.timelineTitle}
          prefix={copy.timelinePrefix}
          number={m.number}
          steps={[
            { day: m.step_1_day, title: m.step_1_title, text: m.step_1_text },
            { day: m.step_2_day, title: m.step_2_title, text: m.step_2_text },
            { day: m.step_3_day, title: m.step_3_title, text: m.step_3_text },
            { day: m.step_4_day, title: m.step_4_title, text: m.step_4_text },
          ]}
        />
        <MatterVoice pill={copy.clientVoicePill} quote={m.quote} name={m.quote_name} role={m.quote_role} initials={m.quote_initials} />
        <MatterTeam
          pill={copy.teamPill}
          text={copy.teamText}
          people={team.map((l) => ({ name: l.data.name, role: l.data.role, photo: l.data.photo, photoAlt: l.data.photo_alt }))}
        />
        <MatterNext
          prefix={copy.nextPrefix}
          number={n.number}
          title={n.title}
          text={n.the_outcome}
          href={`/matters/${n.slug}`}
          button={copy.nextButton}
          cover={n.cover}
          coverAlt={n.cover_alt}
        />
      </Base>
    </>
  );
}
