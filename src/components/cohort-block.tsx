import { Action } from "@/components/action";
import { CohortGlyph } from "@/components/cohort-glyph";
import { CohortBadge } from "@/components/cohort-logo";
import { Tags } from "@/components/section";
import { cohortStatuses } from "@/content/cohorts";
import { trackNumber, type Track } from "@/content/tracks";
import { getCohort } from "@/lib/roster";

/** Each cohort's panel ground: the same palette, its own light. */
export const cohortGrounds: Record<Track["slug"], string> = {
  builders: "bg-[radial-gradient(circle_at_70%_30%,rgb(187_0_0/0.35),transparent_60%)]",
  investment: "bg-[radial-gradient(circle_at_30%_70%,rgb(140_0_0/0.4),transparent_60%)]",
  research: "bg-[radial-gradient(circle_at_70%_70%,rgb(255_255_255/0.08),transparent_60%)]",
  growth: "bg-[radial-gradient(circle_at_30%_30%,rgb(187_0_0/0.3),transparent_60%)]",
};

/**
 * One cohort as a full-width row: what it is and what members do on one side,
 * its diagram on the other. Rows alternate sides down the page.
 */
export function CohortBlock({ track, index }: { track: Track; index: number }) {
  const cohort = getCohort(track.slug);
  const flip = index % 2 === 1;
  return (
    <article
      id={`cohort-${track.slug}`}
      className="cohort grid scroll-mt-28 gap-10 border-b border-white/10 py-14 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20"
    >
      <div className={flip ? "lg:order-last" : ""}>
        <p className="eyebrow flex flex-wrap items-center gap-x-3 gap-y-2">
          <span>Cohort #{trackNumber(index)}</span>
          {cohort?.isNew && <span className="bg-scarlet px-2 py-0.5 text-white">New</span>}
          {cohort?.formerly && <span className="text-gray-400">Formerly {cohort.formerly}</span>}
        </p>
        <h3 className="display mt-5 text-[clamp(2.125rem,4vw,3.5rem)] leading-[0.95]">{track.name}</h3>
        <p className="mt-5 max-w-[44ch] text-lead text-gray-200">{track.focus}</p>
        <div className="mt-6">
          <Tags items={track.keywords} />
        </div>
        <ul className="mt-8 grid gap-2.5">
          {track.activities.slice(0, 3).map((a) => (
            <li key={a} className="flex gap-3 text-gray-400">
              <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-scarlet" />
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Action href={`/cohorts/${track.slug}`} variant="outline">
            Explore {track.name}
          </Action>
          {cohort && (
            <p className="meta">
              {cohort.term} · {cohortStatuses[cohort.status]}
            </p>
          )}
        </div>
      </div>

      <div
        className={`relative isolate aspect-[16/10] overflow-hidden lg:aspect-[5/4] border border-white/10 bg-coal ${cohortGrounds[track.slug]}`}
      >
        <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10 [mask-image:none] opacity-70" />
        <CohortGlyph slug={track.slug} className="absolute inset-[8%] size-[84%]" />
        <span className="meta absolute top-0 left-0 bg-ink px-2.5 py-1.5 text-gray-200">{trackNumber(index)}</span>
        <CohortBadge slug={track.slug} className="absolute right-4 bottom-4 size-14" />
      </div>
    </article>
  );
}
