import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { notFound } from "next/navigation";
import { Action, TextLink } from "@/components/action";
import { CohortGlyph } from "@/components/cohort-glyph";
import { CohortBadge } from "@/components/cohort-logo";
import { Mark } from "@/components/logo";
import { MonumentViewer } from "@/components/world/monument-viewer";
import { PageHero } from "@/components/page-hero";
import { PeopleGrid, PersonCard } from "@/components/person-card";
import { Band, Cells, Closing, Split } from "@/components/section";
import { cohorts, type Highlight } from "@/content/cohorts";
import { getLab } from "@/content/labs";
import { site } from "@/content/site";
import { trackNamed } from "@/content/tracks";
import { cohortMembers, cohortRole, getCohort, orderedCohorts } from "@/lib/roster";

export function generateStaticParams() {
  return cohorts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cohorts/[slug]">): Promise<Metadata> {
  const cohort = getCohort((await params).slug);
  if (!cohort) return {};
  return {
    title: `${cohort.name} cohort`,
    description: `${cohort.summary} ${site.name}.`,
    alternates: { canonical: `/cohorts/${cohort.slug}` },
  };
}

function HighlightList({ items }: { items: Highlight[] }) {
  return (
    <ul className="rule border-t">
      {items.map((h) => (
        <li key={h.title} className="rise rule grid gap-x-8 gap-y-2 border-b py-7 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-baseline">
          <h3 className="text-subhead font-semibold tracking-tight">{h.title}</h3>
          <div>
            <p className="max-w-[56ch] opacity-85">{h.text}</p>
            {h.links && (
              <p className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                {h.links.map((l) => (
                  <a key={l.url} href={l.url} rel="noopener" className="link inline-flex items-center gap-1.5 font-semibold">
                    {l.label}
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </a>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

export default async function CohortPage({ params }: PageProps<"/cohorts/[slug]">) {
  const cohort = getCohort((await params).slug);
  if (!cohort) notFound();

  const track = trackNamed(cohort.name);
  const lab = track && getLab(track.slug);
  const members = cohortMembers(cohort.slug);
  const others = orderedCohorts.filter((c) => c.slug !== cohort.slug);

  return (
    <>
      <PageHero tone="day" title={`${cohort.name}.`} action={<Action href="/cohorts#interest">Join {cohort.name}</Action>}>
        {cohort.isNew ? `New this year. ${cohort.summary.replace(/^Our newest cohort\. /, "")}` : cohort.summary}
      </PageHero>

      {track && (
        <section aria-label="Logo" className="rule relative border-t bg-black">
          <MonumentViewer slug={track.slug} className="h-[min(60svh,36rem)] w-full">
            <CohortGlyph slug={track.slug} className="h-4/5" />
          </MonumentViewer>
          <div className="shell pointer-events-none absolute inset-x-0 bottom-8 flex max-w-none items-center gap-5">
            <CohortBadge slug={track.slug} className="size-20" />
            <p className="max-w-[34ch] text-lead font-semibold">{track.focus}</p>
          </div>
        </section>
      )}

      <Split title="What we do" tone="mist">
        <div className="grid max-w-[62ch] gap-6">
          {cohort.intro.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lead" : "muted"}>
              {p}
            </p>
          ))}
        </div>
        <ul className="mt-12 flex flex-wrap gap-3">
          {cohort.focus.map((f) => (
            <li key={f} className="rule flex items-center gap-3 border px-5 py-3">
              <span aria-hidden="true" className="size-2.5 bg-scarlet" />
              {f}
            </li>
          ))}
        </ul>
        {lab && (
          <div className="mt-12 border border-black/15 bg-white p-6 lg:p-8">
            <h3 className="wide text-cell">{lab.title}</h3>
            <p className="muted mt-3 mb-5 max-w-[52ch]">{lab.hook}</p>
            <TextLink href={`/labs/${lab.slug}`}>Try the lab</TextLink>
          </div>
        )}
      </Split>

      {cohort.teams && cohort.teams.length > 0 && (
        <Band title="Teams">
          <Cells
            columns={cohort.teams.length >= 3 ? 3 : 2}
            items={cohort.teams.map((t) => ({ title: t.name, text: t.focus }))}
          />
        </Band>
      )}

      <Split title={cohort.isNew ? "Just getting started" : "What we’ve done so far"} tone="paper">
        {cohort.done && cohort.done.length > 0 ? (
          <HighlightList items={cohort.done} />
        ) : cohort.isNew ? (
          <p className="max-w-[56ch] text-lead">
            {cohort.name} launched this year, so this page is a blank canvas. Join now and help write the first
            chapter: founding members decide what the cohort becomes.
          </p>
        ) : (
          <p className="flex max-w-[56ch] items-center gap-4 text-lead">
            <Mark className="h-6 w-9 shrink-0 text-scarlet" />
            We’re adding this semester’s highlights here soon.
          </p>
        )}
      </Split>

      <Split title="Next semester" tone="scarlet">
        <p className="mb-10 max-w-[52ch] text-lead">What {cohort.name} members can look forward to.</p>
        <ul className="grid gap-px bg-white/30 sm:grid-cols-2">
          {cohort.ahead.map((a) => (
            <li key={a.title} className="bg-scarlet p-6 lg:p-8">
              <h3 className="wide text-cell">{a.title}</h3>
              <p className="mt-3 max-w-[38ch] opacity-90">{a.text}</p>
            </li>
          ))}
        </ul>
      </Split>

      {members.length > 0 && (
        <Band title="Members">
          <PeopleGrid>
            {members.map((m) => (
              <PersonCard key={m.id} person={m} role={cohortRole(m, cohort.slug)} />
            ))}
          </PeopleGrid>
        </Band>
      )}

      <section className="band bg-mist text-black">
        <div className="shell">
          <h2 className="mb-6 font-semibold">Other cohorts</h2>
          <p className="flex flex-wrap gap-x-10 gap-y-3 text-lead">
            {others.map((c) => (
              <TextLink key={c.slug} href={`/cohorts/${c.slug}`}>
                {c.name}
              </TextLink>
            ))}
          </p>
        </div>
      </section>

      <Closing title={`Sound like you? Join ${cohort.name}.`} href="/cohorts#interest" label="Fill out the interest form" />
    </>
  );
}
