import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/icons";
import { JoinButton } from "@/components/join-button";
import { cohorts } from "@/content/cohorts";
import { photos } from "@/content/photos";
import { joinLinks, site, stats } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { withBasePath } from "@/lib/url";

export const metadata: Metadata = {
  title: { absolute: site.name },
  alternates: { canonical: "/" },
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** The hero collage, in reading order. The first photo runs the full width. */
const collage = [
  photos.clubRoom,
  photos.classroom,
  photos.conferenceGroup,
  photos.conferenceStage,
  photos.rooftop,
];

function Hero() {
  return (
    <section className="grid border-b border-line lg:min-h-[min(92svh,940px)] lg:grid-cols-2">
      <div className="relative flex flex-col justify-center px-[clamp(1rem,0.5rem+2.5vw,2rem)] py-[clamp(3rem,2rem+6vw,5rem)] lg:pr-[clamp(2rem,4vw,4rem)] lg:pl-[max(clamp(1rem,0.5rem+2.5vw,2rem),calc((100vw-87.5rem)/2))]">
        <div aria-hidden="true" className="dot-grid" />
        <div className="relative">
          <p className="rise eyebrow">The Ohio State University</p>
          <h1
            className="rise mb-5 font-display text-display leading-[0.92] font-bold tracking-[-0.03em] uppercase"
            style={delay(60)}
          >
            Blockchain
            <span className="block text-accent">Club</span>
          </h1>
          <p className="rise lead mb-8 max-w-[42ch]" style={delay(120)}>
            {site.tagline}
          </p>
          <div className="rise flex flex-wrap gap-3" style={delay(180)}>
            {joinLinks.groupme ? (
              <JoinButton href={joinLinks.groupme}>Join the GroupMe</JoinButton>
            ) : (
              <a href="#get-involved" className="btn btn-solid">
                Join the club
              </a>
            )}
            <Link href="/cohorts" className="btn btn-outline">
              Explore Cohorts
            </Link>
          </div>
        </div>
      </div>
      <div className="grid aspect-[4/5] grid-cols-2 grid-rows-[1.35fr_1fr_1fr] gap-1 border-t border-line sm:aspect-[5/4] lg:aspect-auto lg:border-t-0 lg:border-l">
        {collage.map((photo, i) => (
          <div key={photo.src.src} className="relative overflow-hidden bg-surface first:col-span-2">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              preload={i === 0}
              loading={i === 0 ? undefined : "eager"}
              placeholder="blur"
              sizes={i === 0 ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 25vw, 50vw"}
              className="object-cover"
              style={{ objectPosition: photo.focus }}
            />
          </div>
        ))}
      </div>
    </section>
  );
}

function Sponsors() {
  return (
    <section className="gutter border-b border-line py-[clamp(2.5rem,1.5rem+4vw,4.5rem)]">
      <div className="shell grid items-center gap-8 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-16">
        <h2 className="heading">Our sponsors</h2>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {sponsors.map((s) => (
            <li key={s.name}>
              <a
                href={s.url}
                target="_blank"
                rel="noopener sponsored"
                className="flex h-36 items-center justify-center gap-4 bg-black px-6 transition-colors hover:bg-raised"
              >
                <Image
                  src={withBasePath(s.logo)}
                  alt={s.markOnly ? "" : s.name}
                  width={s.markOnly ? 44 : 174}
                  height={s.markOnly ? 44 : 40}
                  unoptimized
                />
                {s.markOnly && <span className="font-display text-h4 font-semibold">{s.name}</span>}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const generalBody = [
  { title: "Learn about crypto", text: "Start from zero or go deeper. No experience needed." },
  { title: "Meet other students", text: "Find people at Ohio State who are into the same things you are." },
  { title: "Meet professionals", text: "Talk with and get to know people who work in the space." },
  { title: "Hear from companies", text: "Companies come in to share what they’re building and how they got there." },
];

function WhatWeDo() {
  return (
    <section className="gutter relative py-[clamp(3.5rem,2rem+7vw,7.5rem)]">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <p className="eyebrow">What we do</p>
          <h2 className="heading">Events all semester long</h2>
          <p className="lead mt-5 max-w-[46ch]">
            Our general body is the whole club together. We host events throughout the semester so students can learn
            about crypto and connect with the people in it.
          </p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {generalBody.map((item) => (
            <li key={item.title} className="border-t border-line py-6">
              <h3 className="mb-2 font-display text-h4 font-semibold">{item.title}</h3>
              <p className="text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function ByTheNumbers() {
  if (stats.length === 0) return null;
  return (
    <section className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <h2 className="eyebrow">By the numbers</h2>
        <dl className="grid gap-x-8 border-t border-line sm:grid-cols-2 xl:grid-cols-4 xl:gap-0">
          {stats.map((s) => (
            <div
              key={s.label}
              className="flex flex-col border-b border-line px-2 py-8 xl:border-b-0 xl:border-l xl:px-6 xl:first:border-l-0 xl:first:pl-0"
            >
              <dd className="order-first font-display text-stat leading-none font-bold tracking-[-0.02em] text-accent tabular-nums">
                {s.value}
              </dd>
              <dt className="mt-3 font-display text-h4 font-semibold">{s.label}</dt>
              <dd className="mt-2 text-small leading-normal text-faint">{s.note}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Cohorts() {
  return (
    <section className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <h2 className="heading mb-10">Four cohorts, one community</h2>
        <div className="border-b border-line">
          {cohorts.map((c) => (
            // Sharing a name means opening one closes the others.
            <details key={c.slug} name="cohorts" className="accordion group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 transition-colors hover:text-accent lg:py-8 [&::-webkit-details-marker]:hidden">
                <h3 className="font-display text-h2 leading-[1.05] font-bold tracking-[-0.02em]">{c.name}</h3>
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                  className="shrink-0 text-accent transition-transform duration-200 group-open:rotate-45"
                >
                  <path d="M12 4v16M4 12h16" />
                </svg>
              </summary>
              <div className="pb-10">
                <p className="lead mb-6 max-w-[62ch]">{c.description}</p>
                <p className="mb-8 flex flex-wrap gap-2">
                  {c.focus.map((f) => (
                    <span key={f} className="tag">
                      {f}
                    </span>
                  ))}
                </p>
                <Link href={`/cohorts/${c.slug}`} className="btn btn-outline">
                  More about {c.name}
                  <Arrow />
                </Link>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section id="get-involved" className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative">
        <h2 className="mb-10 text-center font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase">
          Get <span className="text-accent">involved</span>
        </h2>
        <div className="grid gap-px border border-scarlet/40 bg-scarlet/40 md:grid-cols-2">
          <div className="flex flex-col items-start bg-surface p-[clamp(1.75rem,1rem+3vw,3.5rem)]">
            <h3 className="heading mb-4">Want to join the club?</h3>
            <p className="lead mb-8 max-w-[40ch]">
              Join the GroupMe. It’s where we post events and updates, and any Ohio State student is welcome.
            </p>
            <div className="mt-auto">
              <JoinButton href={joinLinks.groupme}>Join the GroupMe</JoinButton>
            </div>
          </div>
          <div className="flex flex-col items-start bg-surface p-[clamp(1.75rem,1rem+3vw,3.5rem)]">
            <h3 className="heading mb-4">Want to be a sponsor?</h3>
            <p className="lead mb-8 max-w-[40ch]">
              Tell us about your company and how you’d like to work with our students.
            </p>
            <div className="mt-auto">
              <JoinButton href={joinLinks.sponsorForm}>Sponsor form</JoinButton>
            </div>
          </div>
        </div>
        <p className="mt-10 text-center">
          <Link href="/team" className="btn btn-outline">
            Meet the Team
          </Link>
        </p>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Sponsors />
      <WhatWeDo />
      <ByTheNumbers />
      <Cohorts />
      <GetInvolved />
    </>
  );
}
