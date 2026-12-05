import type { Metadata } from "next";
import Image from "next/image";
import type { CSSProperties } from "react";
import { Action, TextLink } from "@/components/action";
import { ChannelList } from "@/components/channel-list";
import { CohortBadge } from "@/components/cohort-logo";
import { EventKinds, EventList } from "@/components/event-list";
import { OvalStatic } from "@/components/oval-static";
import { PhotoFlight } from "@/components/photo-flight";
import { ScrollWords } from "@/components/scroll-words";
import { Cells } from "@/components/section";
import { SponsorGrid } from "@/components/sponsor-grid";
import { TeamCard } from "@/components/team-card";
import { OvalWorld } from "@/components/world/oval-world";
import { photos, type PhotoId } from "@/content/photos";
import { site } from "@/content/site";
import { sponsors } from "@/content/sponsors";
import { trackNumber, tracks } from "@/content/tracks";
import { getEvents } from "@/lib/events";
import { execBoard } from "@/lib/roster";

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

/** The photos above the fold: one big room, then two smaller moments. */
const collage: { id: PhotoId; className: string; sizes: string; priority?: boolean }[] = [
  { id: "meeting", className: "col-span-2 aspect-[16/10]", sizes: "(min-width: 64rem) 52vw, 100vw", priority: true },
  { id: "members", className: "aspect-[4/3]", sizes: "(min-width: 64rem) 26vw, 50vw" },
  { id: "rooftop", className: "aspect-[4/3]", sizes: "(min-width: 64rem) 26vw, 50vw" },
];

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default async function Home() {
  const { upcoming } = await getEvents();
  const leaders = execBoard().slice(0, 6);

  return (
    <>
      <section className="relative isolate overflow-hidden bg-mist text-black">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[radial-gradient(60rem_30rem_at_100%_0%,#f9e3e1,transparent_70%)]"
        />
        <div className="shell grid gap-10 pt-8 pb-16 lg:min-h-[min(54rem,calc(100svh-4.5rem))] lg:grid-cols-12 lg:items-center lg:gap-14 lg:pt-12 lg:pb-20">
          <ul className="enter grid grid-cols-2 gap-2 sm:gap-3 lg:order-last lg:col-span-6" style={delay(120)}>
            {collage.map(({ id, className, sizes, priority }) => {
              const photo = photos[id];
              return (
                <li key={id} className={`relative overflow-hidden bg-blush ${className}`}>
                  <Image
                    src={photo.full}
                    alt={photo.alt}
                    fill
                    sizes={sizes}
                    priority={priority}
                    placeholder="blur"
                    className="object-cover"
                    style={{ objectPosition: `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` }}
                  />
                </li>
              );
            })}
          </ul>
          <div className="lg:col-span-6">
            <p className="enter flex items-center gap-3 font-semibold tracking-tight">
              <span aria-hidden="true" className="size-3 shrink-0 bg-scarlet" />
              {site.name}
            </p>
            <h1 className="wide mt-6 text-[clamp(2.375rem,4.6vw,4.5rem)] leading-[0.98]">
              <span className="hero-line block" style={delay(80)}>
                Learn crypto.
              </span>
              <span className="hero-line block" style={delay(190)}>
                Make friends.
              </span>
              <span className="hero-line block text-scarlet lg:whitespace-nowrap" style={delay(300)}>
                Grow together.
              </span>
            </h1>
            <p className="enter mt-8 max-w-[34rem] text-lead" style={delay(480)}>
              {site.description}
            </p>
            <div className="enter mt-8 flex flex-wrap gap-3" style={delay(600)}>
              <Action href="/general-body">Join the Community</Action>
              <Action href="#get-involved" variant="outline">
                Ways to get involved
              </Action>
            </div>
          </div>
        </div>
      </section>

      <section id="get-involved" className="grid lg:grid-cols-2">
        <div className="bg-white py-24 text-black pr-[clamp(1.25rem,4vw,4rem)] pl-[calc(max(0px,(100vw-92rem)/2)+clamp(1.25rem,4vw,4rem))] lg:py-32">
          <p className="font-mono text-sm tracking-wider uppercase opacity-70">Open to everyone</p>
          <h2 className="rise wide mt-4 max-w-[13ch] text-heading">The general body.</h2>
          <p className="muted mt-6 mb-10 max-w-[42ch] text-lead">
            Guest speakers, education panels, giveaways, and socials. No application and no experience needed. Just
            show up.
          </p>
          <Action href="/general-body">Join the GroupMe</Action>
        </div>
        <div className="bg-scarlet px-[clamp(1.25rem,4vw,4rem)] py-24 text-white lg:py-32">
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

      <section id="about" aria-labelledby="about-title" className="band bg-mist text-black">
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

      <div id="cohorts">
        <OvalWorld
          hero={
            <>
              <p className="flex items-center gap-3 font-semibold tracking-tight lg:text-subhead">
                <span aria-hidden="true" className="size-3 shrink-0 bg-scarlet" />
                Our cohorts
              </p>
              <h2 className="metal wide mt-6 text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95]">
                Four cohorts. <span className="block">One community.</span>
              </h2>
              <div className="mt-8 max-w-[34rem] lg:mt-auto lg:max-w-[29rem]">
                <p className="text-lead">
                  When you’re ready to go deeper, join a small team that builds, invests, researches, or grows the
                  club. Scroll to meet each one.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Action href="/cohorts">Cohorts overview</Action>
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
              <h3 className="metal wide mt-5 text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95]">{name}</h3>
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
                Find your people. <span className="block">We’ll save you a seat.</span>
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <Action href="/cohorts#interest">Fill out the interest form</Action>
                <Action href="/find-your-cohort" variant="outline">
                  Find your cohort
                </Action>
              </div>
            </div>
          }
        />
      </div>

      <section id="photos" aria-labelledby="photos-title">
        <PhotoFlight titleId="photos-title" title="More than a club. A community." />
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

      <section id="events" className="band bg-mist text-black">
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
        <section id="team" className="band">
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
