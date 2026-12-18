import type { Metadata } from "next";
import { Action } from "@/components/action";
import { CohortBlock } from "@/components/cohort-block";
import { InterestForm } from "@/components/interest-form";
import { PageHero } from "@/components/page-hero";
import { Eyebrow, Rows, Split } from "@/components/section";
import { interestFormEndpoint, site } from "@/content/site";
import { tracks } from "@/content/tracks";
import { orderedCohorts } from "@/lib/roster";

export const metadata: Metadata = {
  title: "Cohorts",
  description: `The four cohorts at ${site.name}, Builders, Investment, Research, and Growth, and how to join one.`,
  alternates: { canonical: "/cohorts" },
};

const format = [
  { title: "Fill out the form", text: "Tell us a little about yourself and which cohorts sound fun. Any major, any year." },
  { title: "Meet the team", text: "We reach out to chat and help you find the cohort that fits you best." },
  { title: "Jump in", text: "Work alongside driven students on real projects all semester." },
];

export default function Cohorts() {
  return (
    <>
      <PageHero
        eyebrow="Cohorts"
        title="Find your"
        accent="people."
        action={
          <>
            <Action href="#interest">Join a cohort</Action>
            <Action href="/find-your-cohort" variant="outline">
              Take the cohort quiz
            </Action>
          </>
        }
      >
        <p>
          Cohorts are small groups of members who go deeper together. Pick the one that excites you, or try more
          than one. No experience needed.
        </p>
      </PageHero>

      <nav aria-label="Cohorts" className="sticky top-[4.5rem] z-30 border-b border-white/10 bg-ink/90 backdrop-blur-xl">
        <ol className="shell flex gap-6 overflow-x-auto py-3">
          {orderedCohorts.map((c, i) => (
            <li key={c.slug} className="shrink-0">
              <a href={`#cohort-${c.slug}`} className="flex items-baseline gap-2 py-1 text-sm font-semibold text-gray-200 hover:text-white">
                <span className="meta text-scarlet-light">{String(i + 1).padStart(2, "0")}</span>
                {c.name}
              </a>
            </li>
          ))}
          <li className="ml-auto shrink-0">
            <a href="#interest" className="meta inline-block py-1.5 text-gray-200 hover:text-white">
              Interest form →
            </a>
          </li>
        </ol>
      </nav>

      <section aria-label="The four cohorts" className="pb-[clamp(4.5rem,9vw,8.5rem)]">
        <div className="shell">
          {tracks.map((track, i) => (
            <CohortBlock key={track.slug} track={track} index={i} />
          ))}
        </div>
      </section>

      <Split eyebrow="Process" title="How joining works" tone="coal">
        <Rows items={format} ordered />
      </Split>

      <section id="interest" className="band scroll-mt-32 border-t border-white/10">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
            <Eyebrow className="mb-5">Interest form</Eyebrow>
            <h2 className="wide text-heading">Tell us about yourself.</h2>
            <p className="mt-6 max-w-[40ch] text-lead text-gray-400">
              Curious about a cohort? It takes about five minutes, and we read every one.
            </p>
          </div>
          <div className="border border-white/10 border-t-scarlet bg-coal p-6 lg:col-span-8 lg:p-10">
            <InterestForm endpoint={interestFormEndpoint} cohorts={orderedCohorts} />
          </div>
        </div>
      </section>
    </>
  );
}
