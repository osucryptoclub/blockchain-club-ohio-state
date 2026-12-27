import type { Metadata } from "next";
import Link from "next/link";
import { Arrow } from "@/components/icons";
import { cohorts } from "@/content/cohorts";

export const metadata: Metadata = {
  title: "Cohorts",
  description: "The club's four cohorts: Research, Investment, Builders, and Growth.",
  alternates: { canonical: "/cohorts" },
};

export default function Cohorts() {
  return (
    <section className="gutter relative py-[clamp(3.5rem,2rem+7vw,7.5rem)]">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <h1 className="mb-12 font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase lg:mb-16">
          Our cohorts
        </h1>
        <ul className="grid border-t border-l border-line md:grid-cols-2">
          {cohorts.map((c) => (
            <li key={c.slug} className="border-r border-b border-line">
              <Link
                href={`/cohorts/${c.slug}`}
                className="group block h-full bg-black p-8 transition-colors hover:bg-surface lg:p-10"
              >
                <h2 className="heading mb-4 flex items-center gap-3">
                  {c.name}
                  <span className="text-muted transition-colors group-hover:text-accent">
                    <Arrow />
                  </span>
                </h2>
                <p className="mb-6 max-w-[52ch] leading-[1.7] text-muted">{c.description}</p>
                <p className="flex flex-wrap gap-2">
                  {c.focus.map((f) => (
                    <span key={f} className="tag">
                      {f}
                    </span>
                  ))}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
