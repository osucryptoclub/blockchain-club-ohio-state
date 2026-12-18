import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cohortNumber, cohorts, getCohort } from "@/content/cohorts";
import { photos } from "@/content/photos";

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

export default async function CohortPage({ params }: PageProps<"/cohorts/[slug]">) {
  const cohort = getCohort((await params).slug);
  if (!cohort) notFound();
  const photo = photos[cohort.photo];

  return (
    <section className="gutter relative py-[clamp(3.5rem,2rem+7vw,7.5rem)]">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <Link
          href="/cohorts"
          className="mb-10 inline-flex items-center gap-2 font-mono text-micro tracking-[0.16em] text-muted uppercase transition-colors hover:text-accent"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
          All cohorts
        </Link>

        <header className="mb-12 lg:mb-16">
          <p className="eyebrow">Cohort {cohortNumber(cohort.slug)}</p>
          <h1 className="mb-5 font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase">
            {cohort.name}
          </h1>
          <p className="lead max-w-[60ch]">{cohort.description}</p>
        </header>

        <div className="grid items-center gap-8 border-t border-line pt-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <h2 className="mb-4 font-mono text-micro tracking-[0.22em] text-accent uppercase">What we do</h2>
            <p className="mb-6 flex flex-wrap gap-2">
              {cohort.focus.map((f) => (
                <span key={f} className="tag">
                  {f}
                </span>
              ))}
            </p>
            <ul className="space-y-3">
              {cohort.highlights.map((h) => (
                <li
                  key={h}
                  className="relative pl-5 text-muted before:absolute before:top-[0.65em] before:left-0 before:h-px before:w-2 before:bg-accent"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative order-first aspect-[16/10] overflow-hidden border border-line bg-surface lg:order-last">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              priority
              placeholder="blur"
              sizes="(min-width: 64rem) 50vw, 100vw"
              className="object-cover"
              style={{ objectPosition: photo.focus }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
