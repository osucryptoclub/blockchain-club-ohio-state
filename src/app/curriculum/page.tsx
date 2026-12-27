import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { JoinButton } from "@/components/join-button";
import { Shoe } from "@/components/shoe";
import { cohorts } from "@/content/cohorts";
import { curriculum } from "@/content/curriculum";

export const metadata: Metadata = {
  title: "Curriculum",
  description: "What members learn, from crypto basics to going deeper in a cohort. No experience needed.",
  alternates: { canonical: "/curriculum" },
};

export default function Curriculum() {
  return (
    <>
      <header className="relative border-b border-line pt-[clamp(3rem,2rem+5vw,6rem)]">
        <div aria-hidden="true" className="dot-grid" />
        <div className="gutter relative">
          <div className="shell">
            <h1 className="mb-6 font-display text-[clamp(2.25rem,1rem+7.5vw,7rem)] leading-[0.95] font-bold tracking-[-0.03em] uppercase">
              Curriculum
            </h1>
            <p className="lead mb-8 max-w-[52ch]">{curriculum.intro}</p>
            <div className="mb-10">
              {curriculum.url ? (
                <JoinButton href={curriculum.url}>Full curriculum</JoinButton>
              ) : (
                <span className="btn border border-dashed border-line-strong text-muted max-sm:whitespace-normal">
                  Full curriculum: Coming soon
                </span>
              )}
            </div>
          </div>
        </div>
        <Shoe />
      </header>

      <section className="gutter py-[clamp(3.5rem,2rem+5vw,6rem)]">
        <div className="shell">
          <h2 className="heading mb-8">What you’ll learn</h2>
          <ol className="border-b border-line">
            {curriculum.units.map((unit, i) => (
              <li
                key={unit.title}
                className="grid gap-x-16 gap-y-5 border-t border-line py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:py-10"
              >
                <h3 className="flex gap-4 font-display text-[clamp(1.375rem,1.2rem+0.9vw,2rem)] leading-tight font-semibold">
                  <span className="w-5 shrink-0 text-accent">{i + 1}</span>
                  {unit.title}
                </h3>
                <div>
                  <p className="mb-5 max-w-[56ch] text-muted">{unit.text}</p>
                  <ul className="flex flex-wrap gap-2">
                    {unit.topics.map((t) => (
                      <li key={t} className="tag">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="heading mb-4">Then go deeper in a cohort</h2>
          <p className="lead mb-10 max-w-[56ch]">
            Once you have the basics, pick the side of crypto you like most and learn it by doing it.
          </p>
          <ul className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {cohorts.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/cohorts/${c.slug}`}
                  className="flex h-full flex-col gap-4 bg-black p-7 transition-colors hover:bg-raised"
                >
                  <h3 className="flex items-center justify-between font-display text-h4 font-semibold">
                    {c.name}
                    <Arrow />
                  </h3>
                  <p className="text-small text-muted">{c.focus.join(", ")}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
