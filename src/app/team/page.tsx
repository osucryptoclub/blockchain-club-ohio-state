import type { Metadata } from "next";
import { Mark } from "@/components/logo";
import { PageHero } from "@/components/page-hero";
import { Closing, SectionHeading } from "@/components/section";
import { TeamCard } from "@/components/team-card";
import { site } from "@/content/site";
import { cohortRole, cohortRoster, execBoard, getCohort } from "@/lib/roster";

export const metadata: Metadata = {
  title: "Team",
  description: `Meet the students who lead ${site.name}, and the members of our cohorts.`,
  alternates: { canonical: "/team" },
};

/** The first cohort a member is in, as one line, e.g. "Builders · Collectors". */
function memberRole(person: Parameters<typeof cohortRole>[0]) {
  const first = person.cohorts?.[0];
  if (!first) return undefined;
  const cohort = getCohort(first.cohort);
  return [cohort?.name, cohortRole(person, first.cohort)].filter(Boolean).join(" · ");
}

export default function Team() {
  const exec = execBoard();
  const officers = exec.filter((p) => p.team?.role !== "Advisor");
  const advisors = exec.filter((p) => p.team?.role === "Advisor");
  const members = cohortRoster();
  return (
    <>
      <PageHero eyebrow="Leadership" title="Meet the" accent="team.">
        <p>
          Meet the people who make the club happen, from the executive board to the members building in every
          cohort.
        </p>
      </PageHero>

      <section className="band">
        <div className="shell">
          <SectionHeading eyebrow="Executive board" title="Officers" />
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {officers.map((p, i) => (
              <TeamCard key={p.id} person={p} role={p.team?.role} index={i} eager={i < 2} />
            ))}
          </ul>

          {advisors.length > 0 && (
            <div className="mt-20 lg:mt-28">
              <SectionHeading eyebrow="Guidance" title="Advisors" />
              <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                {advisors.map((p, i) => (
                  <TeamCard key={p.id} person={p} role={p.team?.role} index={officers.length + i} />
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="band border-t border-white/10 bg-coal">
        <div className="shell">
          <SectionHeading eyebrow="Cohorts" title="Cohort members" />
          {members.length > 0 ? (
            <ul className="grid grid-cols-3 gap-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
              {members.map((p) => (
                <TeamCard key={p.id} person={p} role={memberRole(p)} compact />
              ))}
            </ul>
          ) : (
            <p className="flex max-w-[56ch] items-center gap-4 text-lead text-gray-200">
              <Mark className="h-6 w-9 shrink-0 text-scarlet" />
              Cohort members are added here as they send in their photos.
            </p>
          )}
        </div>
      </section>

      <Closing title="Want to be part of it?" href="/cohorts#interest" label="Join a cohort" />
    </>
  );
}
