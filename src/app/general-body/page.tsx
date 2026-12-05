import type { Metadata } from "next";
import Image from "next/image";
import { Action, TextLink } from "@/components/action";
import { QrCode } from "@/components/qr-code";
import { Cells, Closing, Split } from "@/components/section";
import { photos } from "@/content/photos";
import { channel, site } from "@/content/site";

export const metadata: Metadata = {
  title: "General Body",
  description: `The general body of ${site.name} is open to anyone. Learn the basics of blockchain and crypto with guest speakers, education panels, giveaways, and more.`,
  alternates: { canonical: "/general-body" },
};

const offerings = [
  { title: "Guest speakers", text: "Founders, engineers, and investors share how they got into crypto and what they’re working on." },
  { title: "Education panels", text: "Friendly, beginner-first sessions on wallets, Bitcoin, Ethereum, stablecoins, and more." },
  { title: "Giveaways", text: "Free swag, prizes, and the occasional surprise at our meetings and events." },
  { title: "Socials and trips", text: "Hangouts, side events, and conference trips that are open to the whole general body." },
];

export default function GeneralBody() {
  const groupme = channel("groupme");
  const photo = photos.rooftop;
  return (
    <>
      <section className="relative isolate overflow-hidden bg-mist text-black">
        <div className="shell grid gap-12 pt-20 pb-20 lg:grid-cols-12 lg:items-end lg:pt-28 lg:pb-28">
          <div className="lg:col-span-7">
            <p className="enter flex items-center gap-3 font-mono text-sm tracking-wider uppercase opacity-70">
              <span aria-hidden="true" className="size-2 bg-scarlet" />
              Open to everyone
            </p>
            <h1 className="enter wide mt-5 max-w-[14ch] text-title">The general body.</h1>
            <p className="enter mt-8 max-w-[46ch] text-lead">
              Anyone can join. Any major, any year, zero experience. The general body is where we learn the basics
              of blockchain and crypto together, meet new friends, and have a good time doing it.
            </p>
            <div className="enter mt-10 flex flex-wrap gap-3">
              {groupme.url ? (
                <Action href={groupme.url}>Join the GroupMe</Action>
              ) : (
                <Action href="#groupme">Join the GroupMe</Action>
              )}
              <Action href="/general-body/events" variant="outline">
                See our events
              </Action>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-panel lg:col-span-5">
            <Image
              src={photo.full}
              alt={photo.alt}
              fill
              priority
              sizes="(min-width: 64rem) 40vw, 100vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` }}
            />
            <span aria-hidden="true" className="absolute bottom-0 left-0 size-5 bg-scarlet" />
          </div>
        </div>
      </section>

      <section className="band bg-white text-black">
        <div className="shell">
          <h2 className="rise wide mb-12 max-w-[18ch] text-heading lg:mb-16">What we do together.</h2>
          <Cells items={offerings} columns={4} />
          <p className="muted mt-10 max-w-[60ch] text-lead">
            And many more. Every meeting is built for people who are brand new to crypto, so come as you are and
            bring a friend.
          </p>
        </div>
      </section>

      <Split id="groupme" title="Join the GroupMe" tone="scarlet">
        <div className="grid items-center gap-10 sm:grid-cols-[14rem_minmax(0,1fr)]">
          {groupme.url ? (
            <QrCode url={groupme.url} label="QR code that opens the club GroupMe" className="size-56 p-2" />
          ) : (
            <div className="grid size-56 place-items-center border-2 border-dashed border-white/60 p-6 text-center">
              QR code coming soon
            </div>
          )}
          <div>
            <p className="max-w-[40ch] text-lead">
              Scan the code with your phone camera, or tap the button. The GroupMe is where we post meetings,
              events, and giveaways first.
            </p>
            <div className="mt-8">
              {groupme.url ? (
                <Action href={groupme.url} variant="inverse">
                  Open GroupMe
                </Action>
              ) : (
                <p className="font-semibold">The link is on its way. Check back soon.</p>
              )}
            </div>
          </div>
        </div>
      </Split>

      <section className="band bg-mist text-black">
        <div className="shell flex flex-wrap items-end justify-between gap-8">
          <h2 className="rise wide max-w-[20ch] text-heading">See what you’ve been missing.</h2>
          <TextLink href="/general-body/events">Photos from our events</TextLink>
        </div>
      </section>

      <Closing title="Want to go deeper? Join a cohort." href="/cohorts" label="Explore the cohorts" />
    </>
  );
}
