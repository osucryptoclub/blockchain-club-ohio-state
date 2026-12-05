import type { Metadata } from "next";
import Image from "next/image";
import { Action } from "@/components/action";
import { Band, Cells } from "@/components/section";
import { photos } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: `Who we are and what brings us together. ${site.name} is a welcoming student community for anyone curious about blockchain and crypto.`,
  alternates: { canonical: "/about" },
};

const values = [
  { title: "Community first", text: "Friends first, crypto second. Everyone is welcome, and everyone belongs." },
  { title: "Learn together", text: "No question is too basic. We grow by teaching and helping each other." },
  { title: "Open doors", text: "Speakers, trips, and opportunities that connect students to the industry." },
];

export default function About() {
  const photo = photos.clubRoom;
  return (
    <>
      <section className="bg-mist pt-20 pb-[clamp(5rem,10vw,10rem)] text-black lg:pt-28">
        <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <h1 className="enter wide max-w-[12ch] text-title">About us.</h1>
            <div className="enter mt-10 grid max-w-[58ch] gap-6 text-lead">
              <p>
                {site.name} is a student community for anyone curious about blockchain and crypto. Some of our
                members write code, some study markets, and plenty just joined to see what all the buzz is about.
                Everyone is welcome here.
              </p>
              <p>
                Our general body is open to every Ohio State student, with guest speakers, education panels,
                giveaways, and events that make it easy to learn the basics and meet great people. Members who want
                to go deeper join one of our four cohorts: Builders, Research, Investment, and Growth.
              </p>
              <p>
                Why join? Because of the people. We learn together, travel to conferences together, and help each
                other find internships, jobs, and new friends along the way. Come to a meeting and see for
                yourself.
              </p>
            </div>
            <div className="enter mt-10 flex flex-wrap gap-3">
              <Action href="/general-body">Join the general body</Action>
              <Action href="/cohorts" variant="outline">
                Explore the cohorts
              </Action>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden bg-panel lg:col-span-6 lg:self-start">
            <Image
              src={photo.full}
              alt={photo.alt}
              fill
              priority
              sizes="(min-width: 64rem) 46vw, 100vw"
              placeholder="blur"
              className="object-cover"
              style={{ objectPosition: `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` }}
            />
            <span aria-hidden="true" className="absolute bottom-0 left-0 size-5 bg-scarlet" />
          </div>
        </div>
      </section>

      <Band title="What we’re about" tone="paper">
        <Cells items={values} />
      </Band>
    </>
  );
}
