import type { Metadata } from "next";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Action, TextLink } from "@/components/action";
import { cohortGrounds } from "@/components/cohort-block";
import { CohortGlyph } from "@/components/cohort-glyph";
import { CohortBadge } from "@/components/cohort-logo";
import { Mark } from "@/components/logo";
import { PageHero } from "@/components/page-hero";
import { TeamCard } from "@/components/team-card";
import { Band, Cells, Closing, Eyebrow, Split, Tags } from "@/components/section";
import { cohorts, cohortStatuses, type Highlight } from "@/content/cohorts";
import { getLab } from "@/content/labs";
import { site } from "@/content/site";
import { trackNamed, trackNumber, tracks } from "@/content/tracks";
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
    <ul className="border-t border-white/10">
      {items.map((h) => (
        <li
          key={h.title}
          className="rise grid gap-x-10 gap-y-2 border-b border-white/10 py-7 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-baseline"
        >
          <h3 className="text-subhead font-semibold tracking-tight">{h.title}</h3>
          <div>
            <p className="max-w-[58ch] text-gray-400">{h.text}</p>
            {h.links && (
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {h.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    rel="noopener"
                    className="inline-flex items-center gap-1.5 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase hover:text-scarlet-light"
                  >
                    {l.label}
                    <ArrowUpRight size={15} aria-hidden="true" />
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

/**
 * Everything on this page comes from the URL's slug, so the slug is read inside
 * Suspense: the shared shell Next.js prefetches for every link to this route
 * can't depend on one URL. Each slug is still prerendered in full.
 */
export default function CohortPage({ params }: PageProps<"/cohorts/[slug]">) {
  return (
    <Suspense fallback={<div aria-busy="true" className="min-h-[70svh]" />}>
      <CohortContent params={params} />
    </Suspense>
  );
}

async function CohortContent({ params }: Pick<PageProps<"/cohorts/[slug]">, "params">) {
  const cohort = getCohort((await params).slug);
  if (!cohort) notFound();

  const track = trackNamed(cohort.name);
  const number = track ? trackNumber(tracks.indexOf(track)) : undefined;
  const lab = track && getLab(track.slug);
  const members = cohortMembers(cohort.slug);
  const others = orderedCohorts.filter((c) => c.slug !== cohort.slug);

  return (
    <>
      <PageHero
        eyebrow={[number && `Cohort #${number}`, cohort.term, cohortStatuses[cohort.status]].filter(Boolean).join(" · ")}
        title={cohort.name}
        action={
          <>
            <Action href="/cohorts#interest">Join {cohort.name}</Action>
            {lab && (
              <Action href={`/labs/${lab.slug}`} variant="outline">
                Try the lab
              </Action>
            )}
          </>
        }
        aside={
          track && (
            <div className={`cohort relative isolate aspect-[16/10] overflow-hidden lg:aspect-square border border-white/10 bg-coal ${cohortGrounds[track.slug]}`}>
              <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10 [mask-image:none] opacity-70" />
              <CohortGlyph slug={track.slug} className="glyph absolute inset-[8%] size-[84%]" />
              <span className="meta absolute top-0 left-0 bg-ink px-2.5 py-1.5 text-gray-200">{number}</span>
              <CohortBadge slug={track.slug} className="absolute right-4 bottom-4 size-14" />
            </div>
          )
        }
      >
        {(cohort.isNew || cohort.formerly) && (
          <p className="eyebrow mb-5 flex flex-wrap items-center gap-3">
            {cohort.isNew && <span className="bg-scarlet px-2 py-0.5 text-white">New this year</span>}
            {cohort.formerly && <span className="text-gray-400">Formerly {cohort.formerly}</span>}
          </p>
        )}
        <p>{cohort.summary}</p>
      </PageHero>

      <Split eyebrow="Overview" title="What we do">
        <div className="grid max-w-[64ch] gap-6">
          {cohort.intro.map((p, i) => (
            <p key={p} className={i === 0 ? "text-lead text-gray-200" : "text-gray-400"}>
              {p}
            </p>
          ))}
        </div>
        <div className="mt-10">
          <Tags items={cohort.focus} />
        </div>
        {track && (
          <ul className="mt-12 grid border-t border-l border-white/10 sm:grid-cols-2">
            {track.activities.map((a) => (
              <li key={a} className="flex gap-3 border-r border-b border-white/10 px-5 py-4 text-gray-200">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-scarlet" />
                {a}
              </li>
            ))}
          </ul>
        )}
        {lab && (
          <div className="mt-12 flex flex-wrap items-end justify-between gap-6 border border-white/10 border-l-scarlet bg-coal p-6 lg:p-8">
            <div>
              <p className="meta">Interactive lab</p>
              <h3 className="wide mt-3 text-cell">{lab.title}</h3>
              <p className="mt-3 max-w-[52ch] text-gray-400">{lab.hook}</p>
            </div>
            <TextLink href={`/labs/${lab.slug}`}>Try the lab</TextLink>
          </div>
        )}
      </Split>

      {cohort.teams && cohort.teams.length > 0 && (
        <Band eyebrow="Inside the cohort" title="Teams" tone="coal">
          <Cells
            columns={cohort.teams.length >= 3 ? 3 : 2}
            items={cohort.teams.map((t) => ({ title: t.name, text: t.focus }))}
          />
        </Band>
      )}

      <Split eyebrow="Track record" title={cohort.isNew ? "Just getting started" : "What we’ve done so far"}>
        {cohort.done && cohort.done.length > 0 ? (
          <HighlightList items={cohort.done} />
        ) : cohort.isNew ? (
          <p className="max-w-[56ch] text-lead text-gray-200">
            {cohort.name} launched this year, so this page is a blank canvas. Join now and help write the first
            chapter: founding members decide what the cohort becomes.
          </p>
        ) : (
          <p className="flex max-w-[56ch] items-center gap-4 text-lead text-gray-200">
            <Mark className="h-6 w-9 shrink-0 text-scarlet" />
            We’re adding this semester’s highlights here soon.
          </p>
        )}
      </Split>

      <Band
        eyebrow="Looking ahead"
        title="Next semester"
        intro={`What ${cohort.name} members can look forward to.`}
        tone="coal"
      >
        <Cells columns={cohort.ahead.length === 4 ? 4 : 2} items={cohort.ahead} />
      </Band>

      {members.length > 0 && (
        <Band eyebrow="Roster" title="Members">
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {members.map((m) => (
              <TeamCard key={m.id} person={m} role={cohortRole(m, cohort.slug)} />
            ))}
          </ul>
        </Band>
      )}

      <section className="band border-t border-white/10">
        <div className="shell">
          <Eyebrow className="mb-8">Other cohorts</Eyebrow>
          <ul className="grid gap-px border border-white/10 bg-white/10 lg:grid-cols-3">
            {others.map((c) => {
              const t = trackNamed(c.name);
              return (
                <li key={c.slug} className="bg-ink">
                  <Link
                    href={`/cohorts/${c.slug}`}
                    className="group flex h-full items-center gap-5 p-6 transition-colors hover:bg-panel"
                  >
                    {t && <CohortBadge slug={t.slug} className="size-12 shrink-0" />}
                    <span className="min-w-0 flex-1">
                      <span className="display block text-xl leading-none">{c.name}</span>
                      <span className="mt-2 block text-sm text-gray-400">{c.focus.slice(0, 2).join(" · ")}</span>
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 text-gray-400 transition-transform group-hover:translate-x-1 group-hover:text-white"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Closing title={`Sound like you? Join ${cohort.name}.`} href="/cohorts#interest" label="Fill out the interest form" />
    </>
  );
}
