import type { Metadata } from "next";
import { cohorts } from "@/content/cohorts";

export const metadata: Metadata = {
  title: "Cohorts",
  description: "The club's four cohorts: Builders, Investment, Research, and Growth.",
  alternates: { canonical: "/cohorts" },
};

export default function Cohorts() {
  return (
    <section className="gutter relative py-[clamp(3.5rem,2rem+7vw,7.5rem)]">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <p className="eyebrow">Cohorts</p>
        <h1 className="mb-12 font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase lg:mb-16">
          Our cohorts
        </h1>
        <ul className="grid border-t border-l border-line md:grid-cols-2">
          {cohorts.map((c, i) => (
            <li key={c.slug} id={c.slug} className="scroll-mt-28 border-r border-b border-line bg-black p-8 lg:p-10">
              <p className="mb-4 font-mono text-micro tracking-[0.22em] text-accent uppercase">
                Cohort {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="heading mb-4">{c.name}</h2>
              <p className="max-w-[52ch] leading-[1.7] text-muted">{c.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
