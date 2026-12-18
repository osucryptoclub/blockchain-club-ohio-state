import type { Metadata } from "next";
import { Action } from "@/components/action";
import { ClubPhoto } from "@/components/club-photo";
import { EventKinds, EventList } from "@/components/event-list";
import { JsonLd } from "@/components/json-ld";
import { PageHero } from "@/components/page-hero";
import { Band, Closing } from "@/components/section";
import { channel, site } from "@/content/site";
import { getEvents } from "@/lib/events";
import { siteUrl } from "@/lib/url";

export const metadata: Metadata = {
  title: "Events",
  description: `Meetings, workshops, talks, hackathons, and networking with ${site.name}.`,
  alternates: { canonical: "/events" },
};

export default async function Events() {
  const { upcoming, past } = await getEvents();
  const groupme = channel("groupme");

  return (
    <>
      <PageHero
        eyebrow="Events and community"
        title="Show up."
        accent="Build something."
        action={
          <Action href="/general-body/events" variant="outline">
            Event photos
          </Action>
        }
        aside={
          <ClubPhoto id="conferenceStage" priority sizes="(min-width: 64rem) 40vw, 100vw" className="aspect-[4/3]" />
        }
      >
        <p>Meetings, workshops, talks, and hackathons. Each listing has the date, the place, and what to expect.</p>
      </PageHero>

      <Band eyebrow="Calendar" title="Upcoming">
        {upcoming.length > 0 ? (
          <EventList events={upcoming} />
        ) : (
          <div className="flex flex-wrap items-end justify-between gap-10 border border-white/10 border-l-scarlet bg-coal p-6 lg:p-10">
            <div>
              <p className="meta">Nothing scheduled yet</p>
              <p className="wide mt-4 max-w-[30ch] text-cell">
                New events are posted here first, with confirmed dates and locations.
              </p>
            </div>
            <Action href={groupme.url ?? "/general-body#groupme"}>Get reminders in the GroupMe</Action>
          </div>
        )}
      </Band>

      <Band eyebrow="Formats" title="Kinds of events" tone="coal">
        <EventKinds />
      </Band>

      {past.length > 0 && (
        <Band eyebrow="Archive" title="Past events">
          <EventList events={past} />
        </Band>
      )}

      <Closing title="Next time, bring a friend." href="/join" label="See how to join" />

      {upcoming.map((e) => (
        <JsonLd
          key={e.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "Event",
            name: e.title,
            startDate: e.start,
            endDate: e.end,
            description: e.summary,
            location: { "@type": "Place", name: e.location },
            organizer: { "@type": "Organization", name: site.name, url: siteUrl },
            url: e.url ?? `${siteUrl}/events#${e.slug}`,
          }}
        />
      ))}
    </>
  );
}
