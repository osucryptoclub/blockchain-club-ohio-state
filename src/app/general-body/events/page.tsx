import type { Metadata } from "next";
import { Action } from "@/components/action";
import { ClubPhoto } from "@/components/club-photo";
import { PageHero } from "@/components/page-hero";
import { Closing } from "@/components/section";
import { eventGallery } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Event Photos",
  description: `Photos from the events ${site.name} has hosted and attended, open to the whole general body.`,
  alternates: { canonical: "/general-body/events" },
};

export default function EventPhotos() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Good times,"
        accent="together."
        action={<Action href="/general-body#groupme">Come to the next one</Action>}
      >
        <p>Side events, socials, speaker nights, and trips. Everything here was open to anyone in the general body.</p>
      </PageHero>

      <section className="band">
        <div className="shell">
          <h2 className="sr-only">Photos</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {eventGallery.map(({ photo, wide }) => (
              <li key={photo} className={wide ? "sm:col-span-2" : ""}>
                <ClubPhoto
                  id={photo}
                  drift
                  sizes={wide ? "(min-width: 64rem) 66vw, 100vw" : "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"}
                  className={`aspect-[4/3] ${wide ? "sm:aspect-auto sm:h-full sm:min-h-80" : ""}`}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Closing title="Next time, you should be in the photo." href="/general-body" label="Join the general body" />
    </>
  );
}
