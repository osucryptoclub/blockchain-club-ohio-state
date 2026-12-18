import type { Metadata } from "next";
import { Action, TextLink } from "@/components/action";
import { ClubPhoto } from "@/components/club-photo";
import { QrCode } from "@/components/qr-code";
import { Cells, Closing, Eyebrow, SectionHeading } from "@/components/section";
import { channel, site } from "@/content/site";

export const metadata: Metadata = {
  title: "General Body",
  description: `The general body of ${site.name} is open to anyone. Learn the basics of blockchain and crypto with guest speakers, education panels, giveaways, and more.`,
  alternates: { canonical: "/general-body" },
};

const offerings = [
  { title: "Guest speakers", text: "Founders, engineers, and investors share how they got into crypto and what they’re working on." },
  { title: "Education panels", text: "Beginner-first sessions on wallets, Bitcoin, Ethereum, stablecoins, and more." },
  { title: "Giveaways", text: "Free swag, prizes, and the occasional surprise at our meetings and events." },
  { title: "Socials and trips", text: "Hangouts, side events, and conference trips that are open to the whole general body." },
];

export default function GeneralBody() {
  const groupme = channel("groupme");
  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-white/10">
        <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10" />
        <div className="grid lg:min-h-[min(44rem,calc(100svh-4.5rem))] lg:grid-cols-2">
          <div className="flex flex-col justify-center px-[clamp(1.25rem,4vw,3rem)] pt-20 pb-14 lg:py-24 lg:pl-[max(clamp(1.25rem,4vw,3rem),calc((100vw-82rem)/2+3rem))]">
            <Eyebrow className="enter">Open to everyone</Eyebrow>
            <h1 className="enter display mt-6 text-title">
              The general <span className="text-scarlet">body.</span>
            </h1>
            <p className="enter mt-8 max-w-[46ch] text-lead text-gray-200">
              Anyone can join. Any major, any year, zero experience. The general body is where we learn the basics
              of blockchain and crypto together, meet new friends, and have a good time doing it.
            </p>
            <div className="enter mt-10 flex flex-wrap gap-3">
              <Action href={groupme.url ?? "#groupme"}>Join the GroupMe</Action>
              <Action href="/general-body/events" variant="outline">
                See our events
              </Action>
            </div>
          </div>
          <div className="relative min-h-[20rem] lg:min-h-0">
            <ClubPhoto id="rooftop" priority caption="Speaker event" sizes="(min-width: 64rem) 50vw, 100vw" fill />
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <SectionHeading
            eyebrow="What to expect"
            title="What we do together."
            intro="And many more. Every meeting is built for people who are brand new to crypto, so come as you are and bring a friend."
          />
          <Cells items={offerings} columns={4} />
        </div>
      </section>

      <section id="groupme" className="band scroll-mt-24 border-t border-white/10 bg-coal">
        <div className="shell grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-5">Stay in the loop</Eyebrow>
            <h2 className="wide text-heading">Join the GroupMe.</h2>
            <p className="mt-6 max-w-[44ch] text-lead text-gray-400">
              Tap the button to join. The GroupMe is where we post meetings, events, and giveaways first. On a
              computer? Scan the code with your phone camera.
            </p>
            <div className="mt-10">
              {groupme.url ? (
                <Action href={groupme.url}>Open GroupMe</Action>
              ) : (
                <p className="meta text-gray-200">The link is on its way. Check back soon.</p>
              )}
            </div>
          </div>
          <div className="hidden lg:col-span-6 lg:block lg:justify-self-end">
            <div className="relative border border-white/10 bg-ink p-6">
              <span aria-hidden="true" className="absolute top-0 left-0 size-3 bg-scarlet" />
              {groupme.url ? (
                <QrCode url={groupme.url} label="QR code that opens the club GroupMe" className="size-60 bg-white p-3" />
              ) : (
                <div className="grid size-60 place-items-center border border-dashed border-white/25 p-6 text-center">
                  <span className="meta">QR code coming soon</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="band border-t border-white/10">
        <div className="shell">
          <SectionHeading
            eyebrow="Gallery"
            title="See what you’ve been missing."
            action={<TextLink href="/general-body/events">Photos from our events</TextLink>}
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <ClubPhoto id="rareEvo" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/5]" />
            <ClubPhoto id="meeting" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/5]" />
            <ClubPhoto id="austinNight" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/5]" />
          </div>
        </div>
      </section>

      <Closing title="Want to go deeper? Join a cohort." href="/cohorts" label="Explore the cohorts" />
    </>
  );
}
