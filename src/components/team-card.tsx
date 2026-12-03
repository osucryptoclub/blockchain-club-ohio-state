import Image from "next/image";
import type { Person } from "@/content/people";
import { withBasePath } from "@/lib/url";

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

function LinkedInIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function XIcon({ size }: { size: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
    </svg>
  );
}

const icons: Record<string, typeof LinkedInIcon> = { LinkedIn: LinkedInIcon, X: XIcon };

/**
 * One person on the Team page: a square photo that blurs to reveal their
 * links on hover or focus, then their name and role.
 */
export function TeamCard({ person, role, compact = false }: { person: Person; role?: string; compact?: boolean }) {
  const links = (person.links ?? []).filter((l) => icons[l.label]);
  return (
    <li className="group rule relative flex flex-col border bg-panel transition duration-300 ease-block hover:-translate-y-[3px] hover:border-scarlet focus-within:border-scarlet">
      <div className="relative aspect-square overflow-hidden border-b border-white/10 bg-coal">
        {person.photo ? (
          <Image
            src={withBasePath(person.photo)}
            alt=""
            fill
            sizes={compact ? "(min-width: 80rem) 11rem, (min-width: 40rem) 30vw, 33vw" : "(min-width: 64rem) 15rem, (min-width: 40rem) 30vw, 50vw"}
            className="object-cover object-[50%_25%] transition duration-300 ease-block group-focus-within:scale-[1.04] group-focus-within:blur-[5px] group-focus-within:brightness-[0.48] [@media(hover:hover)]:group-hover:scale-[1.04] [@media(hover:hover)]:group-hover:blur-[5px] [@media(hover:hover)]:group-hover:brightness-[0.48]"
          />
        ) : (
          <span
            aria-hidden="true"
            className={`wide absolute inset-0 grid place-items-center text-white/25 transition duration-300 group-focus-within:opacity-0 [@media(hover:hover)]:group-hover:opacity-0 ${compact ? "text-2xl" : "text-4xl"}`}
          >
            {initials(person.name)}
          </span>
        )}
        {links.length > 0 && (
          <div className="absolute inset-0 z-10 flex scale-[0.92] items-center justify-center gap-3 opacity-0 transition duration-300 ease-block group-focus-within:scale-100 group-focus-within:opacity-100 [@media(hover:hover)]:group-hover:scale-100 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:none)]:hidden">
            {links.map((l) => {
              const Icon = icons[l.label];
              return (
                <a
                  key={l.url}
                  href={l.url}
                  rel="noopener"
                  aria-label={`${person.name} on ${l.label}`}
                  className={`grid place-items-center opacity-90 transition hover:scale-[1.08] hover:opacity-100 ${l.label === "LinkedIn" ? "text-[#0a66c2]" : "text-white"} ${compact ? "size-[34px]" : "size-10"}`}
                >
                  <Icon size={compact ? 22 : 26} />
                </a>
              );
            })}
          </div>
        )}
        <span aria-hidden="true" className="absolute bottom-0 left-0 size-3 bg-scarlet" />
      </div>
      <div className={compact ? "flex-1 p-3" : "flex-1 p-4"}>
        <h3 className={`leading-tight font-semibold ${compact ? "text-sm" : ""}`}>{person.name}</h3>
        {role && (
          <p className={`mt-2 font-mono tracking-[0.16em] text-gray-400 uppercase ${compact ? "text-[0.625rem]" : "text-xs"}`}>
            {role}
          </p>
        )}
        {/* Touch screens have no hover, so links sit under the name instead. */}
        {links.length > 0 && (
          <p className="mt-3 flex gap-2 [@media(hover:hover)]:hidden">
            {links.map((l) => {
              const Icon = icons[l.label];
              return (
                <a key={l.url} href={l.url} rel="noopener" aria-label={`${person.name} on ${l.label}`} className="grid size-8 place-items-center">
                  <Icon size={18} />
                </a>
              );
            })}
          </p>
        )}
      </div>
    </li>
  );
}
