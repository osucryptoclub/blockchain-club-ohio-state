import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Action, TextLink } from "@/components/action";
import { ChannelList } from "@/components/channel-list";
import { EventKinds, EventList } from "@/components/event-list";
import { CohortBadge } from "@/components/cohort-logo";
import { OvalStatic } from "@/components/oval-static";
import { PhotoFlight } from "@/components/photo-flight";
import { OvalWorld } from "@/components/world/oval-world";
import { ScrollWords } from "@/components/scroll-words";
import { Cells } from "@/components/section";
import { SponsorGrid } from "@/components/sponsor-grid";
import { TeamCard } from "@/components/team-card";
import { site } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { trackNamed, trackNumber, tracks } from "@/content/tracks";
import { execBoard, orderedCohorts } from "@/lib/roster";
import { getEvents } from "@/lib/events";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | Learn, connect, and grow together` },
  alternates: { canonical: "/" },
};

const verbs = [
  { title: "Learn", text: "Start from zero. Friendly sessions cover the basics of blockchain and crypto." },
  { title: "Connect", text: "Meet students who share your curiosity, plus speakers from across the industry." },
  { title: "Build", text: "Work on real projects with teammates who have your back." },
  { title: "Grow", text: "Conferences, trips, and opportunities that open doors for your career." },
];

const headline = ["Learn crypto. ", "Make friends. ", "Grow together."];
const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function Home() {
  const { upcoming } = await getEvents();
  const leaders = execBoard().slice(0, 6);

  return (
    <>
      <OvalWorld
        hero={
          <>
            <p className="enter flex items-center gap-3 font-semibold tracking-tight lg:text-subhead">
              <span aria-hidden="true" className="size-3 shrink-0 bg-scarlet" />
              {site.name}
            </p>
            <h1 className="wide mt-6 text-hero md:text-hero-wide lg:mt-8">
              {headline.map((line, i) => (
                <span key={line} className="hero-line metal block md:whitespace-nowrap" style={delay(80 + i * 110)}>
                  {line}
                </span>
              ))}
            </h1>
            <div className="mt-8 max-w-[34rem] lg:mt-auto lg:max-w-[29rem]">
              <p className="enter text-lead" style={delay(480)}>
                {site.description}
              </p>
              <div className="enter mt-8 flex flex-wrap gap-3" style={delay(600)}>
                <Action href="/general-body">Join the Community</Action>
                <Action href="#get-involved" variant="outline">
                  Ways to get involved
                </Action>
              </div>
            </div>
          </>
        }
        chapters={tracks.map(({ slug, name, focus, keywords }, i) => (
          <div key={slug}>
            <p className="flex items-center gap-4 font-semibold">
              <CohortBadge slug={slug} className="size-14 lg:size-16" />
              Cohort {trackNumber(i)}
            </p>
            <h2 className="metal wide mt-5 text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95]">{name}</h2>
            <p className="mt-5 max-w-[26ch] text-lead font-semibold">{focus}</p>
            <p className="mt-4 hidden flex-wrap gap-2 text-sm font-medium sm:flex">
              {keywords.map((k) => (
                <span key={k} className="border border-white/30 bg-black/40 px-3 py-1 backdrop-blur-sm">
                  {k}
                </span>
              ))}
            </p>
            <div className="mt-7">
              <Action href={`/cohorts/${slug}`}>Meet {name}</Action>
            </div>
          </div>
        ))}
        finale={
          <div className="mx-auto max-w-[60rem] text-center">
            <p className="metal wide text-[clamp(2.25rem,6vw,5.5rem)] leading-[0.98]">
              Four cohorts. <span className="block">One community.</span>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Action href="/general-body">Join the Community</Action>
              <Action href="/find-your-cohort" variant="outline">
                Find your cohort
              </Action>
            </div>
          </div>
        }
      />

      <section id="photos" aria-labelledby="photos-title">
        <PhotoFlight titleId="photos-title" title="More than a club. A community." />
      </section>

      <section id="about" aria-labelledby="about-title" className="band rule border-t">
        <div className="shell">
          <h2 id="about-title" className="sr-only">
            About the club
          </h2>
          <ScrollWords
            className="wide max-w-[24ch] text-[clamp(1.875rem,4.9vw,4.75rem)] leading-[1.04]"
            text="A welcoming home at Ohio State for anyone curious about blockchain and crypto."
          />
          <div className="mt-12 flex flex-wrap items-end justify-between gap-8">
            <p className="muted max-w-[52ch] text-lead">
              Whether you’ve never bought a coin or you’ve shipped smart contracts, there’s a place for you here.
              Bring your curiosity. We’ll bring the people.
            </p>
            <TextLink href="/about">About the club</TextLink>
          </div>
          <div className="mt-16 lg:mt-24">
            <Cells items={verbs} columns={4} />
          </div>
        </div>
      </section>

      <section id="get-involved" className="grid lg:grid-cols-2">
        <div className="bg-white py-24 text-black pr-[clamp(1.25rem,4vw,4rem)] pl-[calc(max(0px,(100vw-92rem)/2)+clamp(1.25rem,4vw,4rem))] lg:py-36">
          <p className="font-mono text-sm tracking-wider uppercase opacity-70">Open to everyone</p>
          <h2 className="rise wide mt-4 max-w-[13ch] text-heading">The general body.</h2>
          <p className="muted mt-6 mb-10 max-w-[42ch] text-lead">
            Guest speakers, education panels, giveaways, and socials. No application and no experience needed. Just
            show up.
          </p>
          <Action href="/general-body">Join the GroupMe</Action>
        </div>
        <div className="bg-scarlet px-[clamp(1.25rem,4vw,4rem)] py-24 text-white lg:py-36">
          <p className="font-mono text-sm tracking-wider uppercase opacity-80">Go deeper</p>
          <h2 className="rise wide mt-4 max-w-[13ch] text-heading">The cohorts.</h2>
          <p className="mt-6 mb-10 max-w-[42ch] text-lead opacity-90">
            Small teams that build, research, invest, and grow the club together, all semester long.
          </p>
          <Action href="/cohorts" variant="inverse">
            Explore the cohorts
          </Action>
        </div>
      </section>

      <section id="cohorts" className="band relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(56rem_30rem_at_0%_100%,#5c0000,transparent_70%)]"
        />
        <div className="shell">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-8 lg:mb-16">
            <h2 className="rise wide max-w-[16ch] text-heading">Four cohorts. One community.</h2>
            <TextLink href="/cohorts#interest">Interest form</TextLink>
          </div>
          <ul className="rule grid border-t border-l sm:grid-cols-2 lg:grid-cols-4">
            {orderedCohorts.map((c) => (
              <li key={c.slug} className="rule border-r border-b">
                <Link
                  href={`/cohorts/${c.slug}`}
                  className="group flex h-full flex-col justify-between gap-8 p-6 transition-colors hover:bg-white/5 lg:p-8"
                >
                  <span className="flex items-center justify-between gap-4">
                    <span className="flex items-center gap-4">
                      {trackNamed(c.name) && <CohortBadge slug={trackNamed(c.name)!.slug} className="size-12" />}
                      <span className="wide text-cell">{c.name}</span>
                    </span>
                    <ArrowRight
                      size={18}
                      aria-hidden="true"
                      className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                  <span>
                    {c.isNew && (
                      <span className="mb-3 inline-block bg-scarlet px-2 py-0.5 text-xs font-semibold">New</span>
                    )}
                    <span className="muted block">{c.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {sponsors.length > 0 && (
        <section id="sponsors" className="band bg-white text-black">
          <div className="shell">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-8 lg:mb-16">
              <h2 className="rise wide max-w-[16ch] text-heading">Supported by great partners.</h2>
              <TextLink href="/sponsors">Sponsors &amp; partners</TextLink>
            </div>
            <SponsorGrid sponsors={sponsors} />
          </div>
        </section>
      )}

      <section id="events" className="band rule border-t">
        <div className="shell">
          <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12 lg:items-end">
            <h2 className="rise wide text-heading lg:col-span-7">Come hang out with us.</h2>
            <div className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-5">
              {upcoming.length === 0 && (
                <p className="mb-1 max-w-[46ch] text-lead">
                  New events go up here and in the GroupMe first. Here’s what we usually get up to.
                </p>
              )}
              <TextLink href="/events">All events</TextLink>
              <TextLink href="/general-body/events">Event photos</TextLink>
            </div>
          </div>
          {upcoming.length > 0 ? <EventList events={upcoming.slice(0, 3)} /> : <EventKinds />}
        </div>
      </section>

      {leaders.length > 0 && (
        <section id="team" className="band rule border-t">
          <div className="shell">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-8 lg:mb-16">
              <h2 className="rise wide text-heading">Say hi to the team.</h2>
              <TextLink href="/team">Meet everyone</TextLink>
            </div>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {leaders.map((p) => (
                <TeamCard key={p.id} person={p} role={p.team?.role} />
              ))}
            </ul>
          </div>
        </section>
      )}

      <section id="community" className="band relative isolate overflow-hidden bg-scarlet text-white">
        <OvalStatic className="absolute -top-[25rem] -right-72 -z-10 size-[56rem] text-white/35 max-lg:hidden" />
        <div className="shell">
          <h2 className="rise wide max-w-[13ch] text-title">Better together.</h2>
          <div className="mt-16 grid gap-x-16 gap-y-14 lg:mt-28 lg:grid-cols-2">
            <div>
              <p className="max-w-[40ch] text-lead">
                You don’t need any experience to start. Bring your curiosity, and we’ll help with the rest.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Action href="/general-body" variant="inverse">
                  Join the Community
                </Action>
              </div>
            </div>
            <div>
              <h3 className="mb-5 font-semibold">Where to find us</h3>
              <ChannelList />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
