import type { Metadata } from "next";
import Image from "next/image";
import { Action } from "@/components/action";
import { PageHero } from "@/components/page-hero";
import { Closing } from "@/components/section";
import { eventGallery, photos } from "@/content/photos";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Event Photos",
  description: `Photos from the events ${site.name} has hosted and attended, open to the whole general body.`,
  alternates: { canonical: "/general-body/events" },
};

export default function EventPhotos() {
  return (
    <>
      <PageHero tone="day" title="Good times, together." action={<Action href="/general-body#groupme">Come to the next one</Action>}>
        Side events, socials, speaker nights, and trips. Everything here was open to anyone in the general body.
      </PageHero>

      <section className="band bg-white">
        <div className="shell">
          <h2 className="sr-only">Photos</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {eventGallery.map(({ photo: id, wide }) => {
              const photo = photos[id];
              const caption = "caption" in photo ? photo.caption : null;
              return (
                <li
                  key={id}
                  className={`relative isolate aspect-[4/3] overflow-hidden bg-panel ${wide ? "sm:col-span-2 sm:aspect-auto sm:min-h-80" : ""}`}
                >
                  <Image
                    src={photo.full}
                    alt={photo.alt}
                    fill
                    sizes={wide ? "(min-width: 64rem) 66vw, (min-width: 40rem) 100vw, 100vw" : "(min-width: 64rem) 33vw, (min-width: 40rem) 50vw, 100vw"}
                    placeholder="blur"
                    className="drift object-cover"
                    style={{ objectPosition: `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` }}
                  />
                  {caption && (
                    <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black to-transparent px-5 pt-16 pb-4 text-sm font-medium">
                      {caption}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <Closing title="Next time, you should be in the photo." href="/general-body" label="Join the general body" />
    </>
  );
}
