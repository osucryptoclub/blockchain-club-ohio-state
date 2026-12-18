import type { Metadata } from "next";
import { Action, TextLink } from "@/components/action";
import { ClubPhoto } from "@/components/club-photo";
import { PageHero } from "@/components/page-hero";
import { Cells, Closing, Eyebrow, SectionHeading } from "@/components/section";
import { site } from "@/content/site";
import { orderedCohorts } from "@/lib/roster";

export const metadata: Metadata = {
  title: "About",
  description: `Who we are and what brings us together. ${site.name} is Ohio State’s student club for blockchain and crypto.`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Community first", text: "Friends first, crypto second. Everyone is welcome, and everyone belongs." },
  { title: "Learn together", text: "No question is too basic. We grow by teaching and helping each other." },
  { title: "Open doors", text: "Speakers, trips, and opportunities that connect students to the industry." },
];

const paths = [
  {
    step: "01",
    title: "The general body",
    text: "Open to every Ohio State student, with no application. Guest speakers, education panels, giveaways, and socials that make it easy to learn the basics and meet people.",
    href: "/general-body",
    label: "Join the general body",
  },
  {
    step: "02",
    title: "The cohorts",
    text: `Small teams that go deeper all semester: ${orderedCohorts.map((c) => c.name).join(", ")}. Fill out the interest form whenever you’re ready.`,
    href: "/cohorts",
    label: "Explore the cohorts",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="About the club"
        title="Built for"
        accent="what’s next."
        aside={
          <ClubPhoto
            id="clubRoom"
            priority
            caption="Members in club shirts"
            sizes="(min-width: 64rem) 40vw, 100vw"
            className="aspect-[4/5] max-lg:aspect-[4/3]"
          />
        }
        action={
          <>
            <Action href="/join">Join the Club</Action>
            <Action href="/team" variant="outline">
              Meet the team
            </Action>
          </>
        }
      >
        <p>
          {site.name} is where Ohio State students learn blockchain and crypto and then put it to work. Members
          write code, study markets, publish research, and grow the club, starting from wherever they are.
        </p>
      </PageHero>

      <section className="band">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Eyebrow className="mb-5">Why we exist</Eyebrow>
            <h2 className="rise wide text-heading">Because of the people.</h2>
          </div>
          <div className="grid gap-6 text-lead text-gray-200 lg:col-span-7">
            <p>
              We learn together, travel to conferences together, and help each other find internships, jobs, and new
              friends along the way.
            </p>
            <p className="text-gray-400">
              Whether you’ve never bought a coin or you’ve shipped smart contracts, there’s a place for you here.
              Bring your curiosity. We’ll bring the people. Come to a meeting and see for yourself.
            </p>
          </div>
        </div>
      </section>

      <section className="band border-t border-white/10 bg-coal">
        <div className="shell">
          <SectionHeading eyebrow="What we value" title="What we’re about." />
          <Cells items={values} />
        </div>
      </section>

      <section className="band border-t border-white/10">
        <div className="shell">
          <SectionHeading
            eyebrow="How it works"
            title="Two ways in."
            intro="Start with the general body, and join a cohort whenever you want to go deeper."
          />
          <ol className="grid gap-4 lg:grid-cols-2">
            {paths.map((p) => (
              <li key={p.step} className="flex flex-col border border-white/10 bg-coal p-6 lg:p-10">
                <span className="meta text-scarlet-light">Step {p.step}</span>
                <h3 className="display mt-6 text-[clamp(1.75rem,3vw,2.5rem)] leading-none">{p.title}</h3>
                <p className="mt-5 mb-10 max-w-[52ch] text-gray-400">{p.text}</p>
                <div className="mt-auto">
                  <TextLink href={p.href}>{p.label}</TextLink>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-white/10">
        <div className="grid gap-px bg-white/10 sm:grid-cols-3">
          <ClubPhoto id="classroom" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/3]" caption={false} />
          <ClubPhoto id="conferenceStage" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/3]" caption="UT Austin, November 2026" />
          <ClubPhoto id="members" sizes="(min-width: 40rem) 33vw, 100vw" className="aspect-[4/3]" caption={false} />
        </div>
      </section>

      <Closing
        title="Come to a meeting."
        href="/general-body"
        label="Join the general body"
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
