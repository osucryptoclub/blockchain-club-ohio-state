import type { Metadata } from "next";
import { Mark } from "@/components/logo";
import { Closing } from "@/components/section";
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
  const members = cohortRoster();
  return (
    <>
      <section className="pt-20 pb-[clamp(5rem,10vw,10rem)] lg:pt-28">
        <div className="shell">
          <header className="mb-14 lg:mb-20">
            <p className="enter flex items-center gap-3 font-mono text-sm tracking-wider text-gray-400 uppercase">
              <span aria-hidden="true" className="size-2 bg-scarlet" />
              Who we are
            </p>
            <h1 className="enter wide mt-5 text-title">
              Our <span className="text-scarlet">team</span>
            </h1>
            <p className="enter muted mt-6 max-w-[48ch] text-lead">
              Meet the people who make the club happen, from the executive board to the members building in every
              cohort.
            </p>
          </header>

          <h2 className="sr-only">Executive board</h2>
          <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {exec.map((p) => (
              <TeamCard key={p.id} person={p} role={p.team?.role} />
            ))}
          </ul>

          <div aria-hidden="true" className="my-14 h-px bg-white/25 lg:my-20" />

          <h2 className="mb-6 font-semibold">Cohort members</h2>
          {members.length > 0 ? (
            <ul className="grid grid-cols-3 gap-4 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
              {members.map((p) => (
                <TeamCard key={p.id} person={p} role={memberRole(p)} compact />
              ))}
            </ul>
          ) : (
            <p className="flex max-w-[56ch] items-center gap-4 text-lead">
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
