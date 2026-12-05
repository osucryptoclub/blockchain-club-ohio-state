import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Action } from "@/components/action";
import { CohortBadge } from "@/components/cohort-logo";
import { InterestForm } from "@/components/interest-form";
import { PageHero } from "@/components/page-hero";
import { Rows, Split } from "@/components/section";
import { interestFormEndpoint, site } from "@/content/site";
import { trackNamed } from "@/content/tracks";
import { orderedCohorts } from "@/lib/roster";

export const metadata: Metadata = {
  title: "Cohorts",
  description: `The four cohorts at ${site.name}, Builders, Research, Investment, and Growth, and how to join one.`,
  alternates: { canonical: "/cohorts" },
};

const format = [
  { title: "Fill out the form", text: "Tell us a little about yourself and which cohorts sound fun. Any major, any year." },
  { title: "Meet the team", text: "We reach out to chat and help you find the cohort that fits you best." },
  { title: "Jump in", text: "Work alongside friendly, motivated students on real projects all semester." },
];

export default function Cohorts() {
  return (
    <>
      <PageHero
        tone="day"
        title="Find your people."
        action={
          <>
            <Action href="#interest">Join a cohort</Action>
            <Action href="/find-your-cohort" variant="outline">
              Take the cohort quiz
            </Action>
          </>
        }
      >
        Cohorts are small groups of members who go deeper together. Pick the one that excites you, or try
        more than one. No experience needed.
      </PageHero>

      <section className="band bg-white text-black">
        <div className="shell">
          <h2 className="rise wide mb-12 text-heading lg:mb-16">Our four cohorts</h2>
          <ul className="rule grid border-t border-l md:grid-cols-2">
            {orderedCohorts.map((c) => {
              const track = trackNamed(c.name);
              return (
              <li key={c.slug} className="rule border-r border-b">
                <Link
                  href={`/cohorts/${c.slug}`}
                  className="group flex h-full flex-col gap-10 p-6 transition-colors hover:bg-mist lg:p-10"
                >
                  <span className="flex items-start justify-between gap-6">
                    {track && <CohortBadge slug={track.slug} className="size-16 shrink-0" />}
                    <span className="mr-auto">
                      <span className="widen block text-[clamp(2rem,4vw,3.25rem)] leading-none">{c.name}</span>
                      {(c.isNew || c.formerly) && (
                        <span className="mt-4 flex flex-wrap items-center gap-2 text-sm font-semibold">
                          {c.isNew && <span className="bg-scarlet px-2.5 py-1 text-white">New this year</span>}
                          {c.formerly && <span className="bg-blush px-2.5 py-1">Formerly {c.formerly}</span>}
                        </span>
                      )}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="mt-2 shrink-0 transition-transform duration-300 group-hover:translate-x-1.5"
                    />
                  </span>
                  <span className="mt-auto">
                    <span className="block max-w-[46ch] text-lead">{c.summary}</span>
                    <span className="muted mt-4 block font-mono text-sm">{c.focus.join(" · ")}</span>
                  </span>
                </Link>
              </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Split title="How joining works" tone="mist">
        <Rows items={format} ordered />
      </Split>

      <Split id="interest" title="Interest form" tone="scarlet">
        <p className="mb-10 max-w-[52ch] text-lead">
          Curious about a cohort? Tell us about yourself. It takes about five minutes, and we read every one.
        </p>
        <div className="bg-black p-6 text-white lg:p-10">
          <InterestForm endpoint={interestFormEndpoint} cohorts={orderedCohorts} />
        </div>
      </Split>
    </>
  );
}
