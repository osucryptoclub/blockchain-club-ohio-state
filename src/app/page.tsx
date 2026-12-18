import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Action, TextLink } from "@/components/action";
import { ClubPhoto } from "@/components/club-photo";
import { cohortGrounds } from "@/components/cohort-block";
import { CohortGlyph } from "@/components/cohort-glyph";
import { EventKinds, EventList } from "@/components/event-list";
import { Eyebrow, SectionHeading } from "@/components/section";
import { SponsorGrid } from "@/components/sponsor-grid";
import { channel, site } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { trackNumber, tracks } from "@/content/tracks";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Learn crypto. Build it. Lead it.` },
  alternates: { canonical: "/" },
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/**
 * The home page reads as one continuous scroll on a single ground: sections
 * are spaced, not boxed, and only take padding below so they run together.
 */
const flow = "pb-[clamp(4.5rem,9vw,8.5rem)]";

/** Every cohort keyword, for the ribbon under the hero. */
const ribbon = tracks.flatMap((t) => [t.name, ...t.keywords]);

const groupme = channel("groupme");

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "What is blockchain, in one minute?",
    a: "A blockchain is a shared record that many computers keep in sync, so no single company controls it. It’s the technology behind Bitcoin, Ethereum, and stablecoins, and it’s where our general body meetings start.",
  },
  {
    q: "Do I need experience or a certain major?",
    a: "No. Members come from every major and every year, and plenty started from zero. General body meetings are built for people who are new to crypto.",
  },
  {
    q: "How do I get involved?",
    a: (
      <>
        Join the general body. There’s no application: get on the GroupMe for meeting times, then show up.{" "}
        <Link className="link" href="/join">
          How to join
        </Link>
      </>
    ),
  },
  {
    q: "How do cohorts work?",
    a: (
      <>
        Cohorts are small teams that go deeper for a full semester: Builders, Investment, Research, and Growth. Fill
        out the interest form and we reach out to help you find the one that fits.{" "}
        <Link className="link" href="/find-your-cohort">
          Find your cohort
        </Link>
      </>
    ),
  },
  {
    q: "What events are coming up?",
    a: (
      <>
        Speakers, education panels, socials, and conference trips. New dates go up on the{" "}
        <Link className="link" href="/events">
          events page
        </Link>{" "}
        and in the GroupMe first.
      </>
    ),
  },
  {
    q: "How can my organization partner with the club?",
    a: (
      <>
        Sponsor an event, send a speaker, recruit our members, or build something with a cohort.{" "}
        <Link className="link" href="/sponsors">
          Partner with us
        </Link>
      </>
    ),
  },
];

export default async function Home() {
  const { upcoming } = await getEvents();

  return (
    <>
      {/* Hero: short, so people get to what they came for. */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute -bottom-64 -left-48 -z-10 size-[48rem] bg-[radial-gradient(circle,rgb(187_0_0/0.22),transparent_62%)]"
        />
        <div className="grid lg:min-h-[min(46rem,calc(100svh-4.5rem))] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] pt-16 pb-14 lg:py-20 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-82rem)/2+3rem))]">
            <Eyebrow className="enter">Blockchain at The Ohio State University</Eyebrow>
            <h1 className="display mt-7 text-hero">
              <span className="hero-line block" style={delay(80)}>
                Learn crypto.
              </span>
              <span className="hero-line block" style={delay(180)}>
                Build it.
              </span>
              <span className="hero-line block text-scarlet" style={delay(280)}>
                Lead it.
              </span>
            </h1>
            <p className="enter mt-8 max-w-[44ch] text-lead text-gray-200" style={delay(420)}>
              {site.description}
            </p>
            <div className="enter mt-10 flex flex-wrap gap-3" style={delay(520)}>
              <Action href="/join">Join the Club</Action>
              <Action href="/sponsors" variant="outline">
                Partner with us
              </Action>
            </div>
          </div>
          <div className="enter relative min-h-[22rem] lg:min-h-0" style={delay(160)}>
            <ClubPhoto id="meeting" priority caption={false} sizes="(min-width: 64rem) 50vw, 100vw" fill />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 hidden w-40 bg-linear-to-r from-ink to-transparent lg:block"
            />
            <p className="meta absolute right-0 bottom-0 bg-ink/90 px-3 py-2 text-gray-200 backdrop-blur-sm">
              Club meeting
            </p>
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div aria-hidden="true" className="overflow-hidden border-y border-white/10 py-4">
        <div className="ticker">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 items-center">
              {ribbon.map((word, i) => (
                <li key={`${word}-${i}`} className="meta flex items-center gap-6 pr-6 whitespace-nowrap text-gray-200">
                  {word}
                  <span className="size-1.5 bg-scarlet" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      {/* The club */}
      <section id="about" className="band">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-5">The club</Eyebrow>
            <h2 className="rise wide text-heading">
              Where Ohio State <span className="text-scarlet">does blockchain.</span>
            </h2>
          </div>
          <div className="rise grid content-start gap-6 text-lead text-gray-200 lg:col-span-7">
            <p>
              {site.name} is Ohio State’s student club for blockchain and crypto. We bring in speakers, teach the
              fundamentals, and put members to work on real projects in four cohorts.
            </p>
            <p className="text-gray-400">
              Start in the general body, which is open to every student. Go deeper in a cohort when you’re ready.
            </p>
            <div>
              <TextLink href="/about">More about the club</TextLink>
            </div>
          </div>
        </div>
      </section>

      {/* Cohorts: four blocks, each one a way in. */}
      <section id="cohorts" className={flow}>
        <div className="shell">
          <SectionHeading
            eyebrow="Cohorts"
            title={
              <>
                One club. <span className="text-scarlet">Four cohorts.</span>
              </>
            }
            intro="Small teams that build, invest, research, and grow the club, all semester long."
            action={<TextLink href="/cohorts">Compare cohorts</TextLink>}
          />
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tracks.map((track, i) => (
              <li key={track.slug} className="rise" style={delay(i * 60)}>
                <Link
                  href={`/cohorts/${track.slug}`}
                  className="cohort group flex h-full flex-col border border-white/10 bg-coal transition-colors hover:border-scarlet focus-visible:border-scarlet"
                >
                  <div
                    className={`relative isolate aspect-[16/9] overflow-hidden border-b border-white/10 sm:aspect-square ${cohortGrounds[track.slug]}`}
                  >
                    <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10 opacity-70" />
                    <CohortGlyph slug={track.slug} className="absolute inset-[12%] size-[76%]" />
                    <span className="meta absolute top-0 left-0 bg-ink px-2.5 py-1.5 text-gray-200">
                      {trackNumber(i)}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="display text-2xl">{track.name}</h3>
                    <p className="mt-2 text-sm text-gray-400">{track.focus}</p>
                    <span className="meta mt-auto flex items-center gap-2 pt-6 text-scarlet-light">
                      Explore {track.name}
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* General body and events */}
      <section id="general-body" className={flow}>
        <div className="shell grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-16">
          <div className="lg:col-span-7">
            <Eyebrow className="mb-5">Open to everyone</Eyebrow>
            <h2 className="rise wide text-heading">The general body.</h2>
            <p className="rise mt-6 max-w-[44ch] text-lead text-gray-400">
              No application and no experience needed. Speakers, education panels, socials, and conference trips,
              open to every Ohio State student.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            {groupme.url ? (
              <Action href={groupme.url}>Join the GroupMe</Action>
            ) : (
              <Action href="/general-body">Join the general body</Action>
            )}
            <Action href="/events" variant="outline">
              All events
            </Action>
          </div>
        </div>
        <div className="rise shell mt-12">
          {upcoming.length > 0 ? <EventList events={upcoming.slice(0, 3)} /> : <EventKinds />}
        </div>
        <div className="shell mt-14 grid gap-4 md:grid-cols-3">
          <ClubPhoto id="conferenceGroup" sizes="(min-width: 48rem) 33vw, 100vw" className="rise aspect-[4/3]" drift />
          <ClubPhoto id="rooftop" sizes="(min-width: 48rem) 33vw, 100vw" className="rise aspect-[4/3]" drift />
          <ClubPhoto id="rareEvo" sizes="(min-width: 48rem) 33vw, 100vw" className="rise aspect-[4/3]" drift />
        </div>
      </section>

      {/* Partners */}
      {sponsors.length > 0 && (
        <section id="sponsors" className={flow}>
          <div className="shell">
            <SectionHeading
              eyebrow="Partners"
              title="Backed by our partners."
              action={<TextLink href="/sponsors">Partner with us</TextLink>}
            />
            <SponsorGrid sponsors={sponsors} />
          </div>
        </section>
      )}

      {/* Common questions */}
      <section id="faq" className={flow}>
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <Eyebrow className="mb-5">FAQ</Eyebrow>
            <h2 className="rise wide text-heading">Common questions.</h2>
          </div>
          <div className="border-t border-white/10 lg:col-span-8">
            {faqs.map(({ q, a }) => (
              <details key={q} className="group border-b border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {q}
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center border border-white/15 text-scarlet-light transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-[60ch] pb-6 text-gray-400">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Closing: two ways in. */}
      <section className="relative isolate overflow-hidden border-t border-white/10">
        <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10" />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(70rem_30rem_at_50%_115%,rgb(187_0_0/0.45),transparent_70%)]"
        />
        <div className="shell py-24 lg:py-32">
          <h2 className="rise display mx-auto max-w-[18ch] text-center text-[clamp(2.25rem,5.5vw,4.5rem)] leading-[0.92]">
            Two ways <span className="text-scarlet">in.</span>
          </h2>
          <div className="mt-14 grid gap-4 md:grid-cols-2">
            <div className="rise flex flex-col border border-white/10 bg-ink/80 p-8 backdrop-blur-sm">
              <Eyebrow>Students</Eyebrow>
              <h3 className="display mt-4 text-3xl">Join as a member</h3>
              <p className="mt-4 text-gray-400">
                Come to a general body meeting, then join a cohort when you’re ready. Any major, any year.
              </p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-8">
                <Action href="/join">Join the Club</Action>
                {groupme.url ? (
                  <Action href={groupme.url} variant="outline">
                    Open the GroupMe
                  </Action>
                ) : (
                  <span className="meta">GroupMe link coming soon</span>
                )}
              </div>
            </div>
            <div className="rise flex flex-col border border-white/10 bg-ink/80 p-8 backdrop-blur-sm">
              <Eyebrow>Organizations</Eyebrow>
              <h3 className="display mt-4 text-3xl">Become a partner</h3>
              <p className="mt-4 text-gray-400">
                Sponsor an event, send a speaker, recruit members, or build with a cohort.
              </p>
              <div className="mt-auto flex flex-wrap gap-3 pt-8">
                <Action href="/sponsors">Partner with us</Action>
                <Action href="/contact" variant="outline">
                  Contact us
                </Action>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
