import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Curriculum",
  alternates: { canonical: "/curriculum" },
};

export default function Curriculum() {
  return (
    <section className="gutter relative grid min-h-[calc(100svh-5rem)] place-items-center py-24">
      <div aria-hidden="true" className="dot-grid" />
      <h1 className="relative font-display text-h1 font-bold tracking-[-0.03em] uppercase">Coming Soon</h1>
    </section>
  );
}
