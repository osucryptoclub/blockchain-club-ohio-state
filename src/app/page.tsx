import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow, InstagramIcon } from "@/components/icons";
import { cohorts } from "@/content/cohorts";
import { photos } from "@/content/photos";
import { instagram, site, stats } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: site.name },
  alternates: { canonical: "/" },
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

function Hero() {
  const photo = photos.conferenceGroup;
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
            <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              <InstagramIcon />
              Follow on Instagram
            </a>
            <Link href="/cohorts" className="btn btn-outline">
              Explore Cohorts
            </Link>
          </div>
        </div>
      </div>
      <figure className="relative aspect-[16/11] overflow-hidden border-t border-line lg:aspect-auto lg:border-t-0 lg:border-l">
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
        <div aria-hidden="true" className="absolute inset-0 bg-black/28" />
        <figcaption className="absolute bottom-0 left-0 bg-black/72 px-4 py-3 font-mono text-micro tracking-[0.16em] uppercase">
          University Blockchain Conference, Austin
        </figcaption>
      </figure>
    </section>
  );
}

function WhoWeAre() {
  return (
    <section className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16">
        <div>
          <p className="eyebrow">Who we are</p>
          <h2 className="heading">A home for anyone curious about crypto</h2>
        </div>
        <div className="space-y-5 leading-[1.7] text-muted">
          <p>
            {site.name} is a friendly, student-run community where anyone can learn about blockchain and crypto, meet
            great people, and grow together.
          </p>
          <p>Whether you’ve never bought a coin or you’ve shipped smart contracts, there’s a place for you here.</p>
          <p>
            We meet as a general body for guest speakers, education panels, and socials, and go deeper in{" "}
            <strong className="font-semibold text-white">four cohorts</strong>.
          </p>
          <hr className="my-8 border-line" />
          <p className="font-mono text-micro tracking-[0.22em] text-faint uppercase">No experience needed.</p>
        </div>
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

function WhatWeDo() {
  return (
    <section className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell-wide relative">
        <div className="mb-10">
          <p className="eyebrow">What we do</p>
          <h2 className="heading">Four cohorts, one community</h2>
          <p className="lead mt-4 max-w-[68ch]">
            Small teams that build, research, invest, and grow the club together, all semester long.
          </p>
        </div>
        {cohorts.map((c, i) => {
          const photo = photos[c.photo];
          return (
            <div
              key={c.slug}
              className="grid items-center gap-8 border-t border-line py-12 lg:grid-cols-2 lg:gap-16"
            >
              <div className="min-w-0">
                <p className="mb-4 font-mono text-micro tracking-[0.22em] text-accent uppercase">
                  Cohort {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mb-4 font-display text-h2 leading-[1.05] font-bold tracking-[-0.02em]">{c.name}</h3>
                <p className="mb-6 flex flex-wrap gap-2">
                  {c.focus.map((f) => (
                    <span key={f} className="tag">
                      {f}
                    </span>
                  ))}
                </p>
                <ul className="mb-8 space-y-3">
                  {c.highlights.map((h) => (
                    <li
                      key={h}
                      className="relative pl-5 text-muted before:absolute before:top-[0.65em] before:left-0 before:h-px before:w-2 before:bg-accent"
                    >
                      {h}
                    </li>
                  ))}
                </ul>
                <Link href={`/cohorts#${c.slug}`} className="btn btn-outline">
                  Explore
                  <Arrow />
                </Link>
              </div>
              <div className={`relative order-first aspect-[16/10] overflow-hidden border border-line bg-surface ${i % 2 ? "lg:order-first" : "lg:order-last"}`}>
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(min-width: 64rem) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: photo.focus }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function GetInvolved() {
  return (
    <section className="section">
      <div aria-hidden="true" className="dot-grid" />
      <div className="shell relative border border-scarlet/40 bg-surface p-[clamp(2rem,1rem+5vw,4.5rem)] text-center">
        <p className="eyebrow">Get involved</p>
        <h2 className="mb-5 font-display text-h1 leading-[1.02] font-bold tracking-[-0.03em] uppercase">
          Ready to build the <span className="text-accent">future</span>?
        </h2>
        <p className="lead mx-auto mb-10 max-w-[56ch]">{site.description}</p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={instagram} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Follow on Instagram
            <Arrow />
          </a>
          <Link href="/team" className="btn btn-outline">
            Meet the Team
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <WhoWeAre />
      <ByTheNumbers />
      <WhatWeDo />
      <GetInvolved />
    </>
  );
}
