import type { Metadata } from "next";
import { TeamCard } from "@/components/team-card";
import { people } from "@/content/people";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Our Team",
  description: `Meet the students who lead ${site.name}.`,
  alternates: { canonical: "/team" },
};

export default function Team() {
  return (
    <section className="gutter relative py-[clamp(3.5rem,2rem+7vw,7.5rem)]">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <header className="mb-12 lg:mb-16">
          <p className="eyebrow">Who we are</p>
          <h1 className="font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase">
            Our <span className="text-accent">team</span>
          </h1>
          <p className="lead mt-5 max-w-[48ch]">Meet the people who make the club happen.</p>
        </header>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {people.map((p) => (
            <TeamCard key={p.id} person={p} />
          ))}
        </ul>
      </div>
    </section>
  );
}
