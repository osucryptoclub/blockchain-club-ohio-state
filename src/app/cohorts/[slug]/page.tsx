import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow } from "@/components/icons";
import { JoinButton } from "@/components/join-button";
import { Shoe } from "@/components/shoe";
import { cohorts, getCohort } from "@/content/cohorts";
import { joinLinks } from "@/content/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return cohorts.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/cohorts/[slug]">): Promise<Metadata> {
  const cohort = getCohort((await params).slug);
  if (!cohort) return {};
  return {
    title: `${cohort.name} Cohort`,
    description: cohort.description,
    alternates: { canonical: `/cohorts/${cohort.slug}` },
  };
}

function ComingSoon({ text }: { text: string }) {
  return (
    <div className="border border-dashed border-line-strong px-6 py-10">
      <p className="mb-2 font-display text-h4 font-semibold">Coming soon</p>
      <p className="text-muted">{text}</p>
    </div>
  );
}

export default async function CohortPage({ params }: PageProps<"/cohorts/[slug]">) {
  const cohort = getCohort((await params).slug);
  if (!cohort) notFound();
  const others = cohorts.filter((c) => c.slug !== cohort.slug);

  return (
    <>
      <header className="relative border-b border-line pt-[clamp(3rem,2rem+5vw,6rem)]">
        <div aria-hidden="true" className="dot-grid" />
        <div className="gutter relative">
          <div className="shell">
            <h1 className="mb-6 font-display text-title leading-[0.95] font-bold tracking-[-0.03em] uppercase">
              {cohort.name}
            </h1>
            <p className="lead mb-6 max-w-[60ch]">{cohort.description}</p>
            <p className="mb-10 flex flex-wrap gap-2">
              {cohort.focus.map((f) => (
                <span key={f} className="tag">
                  {f}
                </span>
              ))}
            </p>
          </div>
        </div>
        <Shoe />
      </header>

      <section className="gutter py-[clamp(3.5rem,2rem+5vw,6rem)]">
        <div className="shell">
          <h2 className="heading mb-8">What we do</h2>
          {cohort.activities.length > 0 ? (
            <ul className="grid gap-x-16 md:grid-cols-2">
              {cohort.activities.map((a) => (
                <li key={a.title} className="border-t border-line py-7">
                  <h3 className="mb-2 font-display text-h4 font-semibold">{a.title}</h3>
                  <p className="max-w-[52ch] text-muted">{a.text}</p>
                </li>
              ))}
            </ul>
          ) : (
            <ComingSoon text={`How ${cohort.name} runs and what members work on will go here.`} />
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell">
          <h2 className="heading mb-8">{cohort.work.title}</h2>
          {cohort.work.items.length > 0 ? (
            <ul className="grid gap-6 md:grid-cols-2">
              {cohort.work.items.map((item) => (
                <li key={item.title} className="flex flex-col items-start border border-line bg-surface p-7">
                  <h3 className="mb-2 font-display text-h4 font-semibold">{item.title}</h3>
                  <p className="text-muted">{item.text}</p>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${item.title}`}
                      className="mt-5 inline-flex items-center gap-2 font-semibold text-accent hover:underline"
                    >
                      View project
                      <Arrow />
                    </a>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <ComingSoon text={cohort.work.comingSoon} />
          )}
        </div>
      </section>

      <section className="section">
        <div className="shell grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 className="heading mb-4">Want in?</h2>
            <p className="lead mb-8 max-w-[44ch]">
              Join the GroupMe and say you’re interested in {cohort.name}. No experience needed.
            </p>
            <JoinButton href={joinLinks.groupme}>Join the GroupMe</JoinButton>
          </div>
          <nav aria-label="Other cohorts">
            <h2 className="mb-4 font-display text-h4 font-semibold">Other cohorts</h2>
            <ul className="border-b border-line">
              {others.map((c) => (
                <li key={c.slug} className="border-t border-line">
                  <Link
                    href={`/cohorts/${c.slug}`}
                    className="flex items-center justify-between py-4 transition-colors hover:text-accent"
                  >
                    {c.name}
                    <Arrow />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
    </>
  );
}
