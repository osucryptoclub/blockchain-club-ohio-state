import { TextLink } from "@/components/action";
import { Cells } from "@/components/section";
import { eventTypes, type ClubEvent } from "@/content/events";
import { eventDay, eventMonth, eventWhen } from "@/lib/events";

/** Events as ruled rows: the date block, what it is, where and when, and a link. */
export function EventList({ events }: { events: ClubEvent[] }) {
  return (
    <ul className="border-t border-white/10">
      {events.map((event) => (
        <li
          key={event.slug}
          id={event.slug}
          className="group grid gap-6 border-b border-white/10 py-8 transition-colors sm:grid-cols-[7rem_minmax(0,1fr)] lg:grid-cols-[8rem_minmax(0,1fr)_16rem] lg:gap-10"
        >
          <p aria-hidden="true" className="flex w-24 flex-col border-t-2 border-scarlet pt-3">
            <span className="meta text-scarlet-light">{eventMonth(event)}</span>
            <span className="display mt-1 text-5xl leading-none">{eventDay(event)}</span>
          </p>
          <div>
            <p className="meta">{eventTypes[event.type].singular}</p>
            <h3 className="wide mt-3 text-cell">{event.title}</h3>
            <p className="mt-3 max-w-[60ch] text-gray-400">{event.summary}</p>
          </div>
          <div className="text-sm sm:col-start-2 lg:col-start-auto">
            <p className="font-medium text-gray-200">
              <time dateTime={event.start}>{eventWhen(event)}</time>
            </p>
            <p className="mt-1 text-gray-400">{event.location}</p>
            {event.speaker && <p className="mt-1 text-gray-400">{event.speaker}</p>}
            {event.url && (
              <p className="mt-4">
                <TextLink href={event.url}>Details</TextLink>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}

/** What each kind of event is. Stands in for the calendar while it is empty. */
export function EventKinds() {
  return (
    <Cells
      items={Object.values(eventTypes).map(({ label, description }) => ({ title: label, text: description }))}
    />
  );
}
