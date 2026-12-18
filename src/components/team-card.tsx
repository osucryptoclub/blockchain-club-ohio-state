import Image from "next/image";
import { ChannelIcon } from "@/components/channel-icon";
import type { Person } from "@/content/people";
import { withBasePath } from "@/lib/url";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const icons = { LinkedIn: "linkedin", X: "x", GitHub: "github", Instagram: "instagram" } as const;
type IconLabel = keyof typeof icons;
const hasIcon = (label: string): label is IconLabel => label in icons;

/**
 * One person: a portrait in grayscale that warms to color on hover, then their
 * name, role, and the links they chose to share. Without a photo, initials
 * stand in, so nobody's card looks broken.
 */
export function TeamCard({
  person,
  role,
  compact = false,
  index,
  eager = false,
}: {
  person: Person;
  role?: string;
  compact?: boolean;
  /** Shown as a small number tab on the portrait. */
  index?: number;
  /** Load the portrait right away, for cards that are on screen when the page opens. */
  eager?: boolean;
}) {
  const links = (person.links ?? []).filter((l) => hasIcon(l.label));
  return (
    <li className="group relative flex flex-col border border-white/10 bg-coal transition-colors duration-300 hover:border-white/25 focus-within:border-white/25">
      <div className="relative aspect-[4/5] overflow-hidden bg-panel">
        {person.photo ? (
          <Image
            src={withBasePath(person.photo)}
            alt=""
            fill
            loading={eager ? "eager" : undefined}
            sizes={
              compact
                ? "(min-width: 80rem) 11rem, (min-width: 40rem) 30vw, 33vw"
                : "(min-width: 64rem) 18rem, (min-width: 40rem) 30vw, 50vw"
            }
            className="object-cover object-[50%_22%] grayscale transition duration-500 ease-block group-hover:scale-[1.03] group-hover:grayscale-0 group-focus-within:grayscale-0"
          />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
            <span className="absolute inset-0 grid-ground opacity-60" />
            <span className={`display relative text-white/20 ${compact ? "text-2xl" : "text-5xl"}`}>
              {initials(person.name)}
            </span>
          </span>
        )}
        {index !== undefined && (
          <span aria-hidden="true" className="meta absolute bottom-0 left-0 bg-ink px-2 py-1 text-gray-200">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-0 h-0.5 w-0 bg-scarlet transition-[width] duration-500 ease-block group-hover:w-full"
        />
      </div>
      <div className={`flex flex-1 flex-col ${compact ? "p-3" : "p-4 lg:p-5"}`}>
        <h3 className={`leading-tight font-semibold ${compact ? "text-sm" : "text-[1.0625rem]"}`}>{person.name}</h3>
        {role && <p className={`meta mt-2 text-scarlet-light ${compact ? "text-[0.5625rem]" : ""}`}>{role}</p>}
        {!compact && person.major && <p className="mt-2 text-sm text-gray-400">{person.major}</p>}
        {links.length > 0 && (
          <p className="mt-auto flex gap-1 pt-4">
            {links.map((l) => (
              <a
                key={l.url}
                href={l.url}
                rel="noopener"
                aria-label={`${person.name} on ${l.label}`}
                className="grid size-8 first:-ml-2 place-items-center text-gray-400 transition-colors hover:text-white"
              >
                <ChannelIcon id={icons[l.label as IconLabel]} size={16} />
              </a>
            ))}
          </p>
        )}
      </div>
    </li>
  );
}
