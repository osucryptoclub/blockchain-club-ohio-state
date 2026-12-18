import { ArrowUpRight, Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Sponsor } from "@/content/sponsors";
import { withBasePath } from "@/lib/url";

/**
 * Confirmed sponsors as logo tiles: the logo on a light plate, in grayscale
 * until hovered, with a line about the organization beneath. The last tile
 * invites the next partner.
 */
export function SponsorGrid({ sponsors, invite = true }: { sponsors: Sponsor[]; invite?: boolean }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sponsors.map((s) => (
        <li key={s.name}>
          <a
            href={s.url}
            rel="noopener sponsored"
            className="group flex h-full flex-col border border-white/10 bg-coal transition-colors duration-300 hover:border-white/25"
          >
            <span className="grid h-40 place-items-center bg-paper px-8 text-ink">
              {s.logo && s.markOnly ? (
                <span className="flex items-center gap-3 grayscale transition duration-300 group-hover:grayscale-0">
                  <Image src={withBasePath(s.logo)} alt="" width={44} height={44} unoptimized className="size-11 shrink-0" />
                  <span className="display text-xl leading-[0.95]">{s.name}</span>
                </span>
              ) : s.logo ? (
                <Image
                  src={withBasePath(s.logo)}
                  alt={s.name}
                  width={280}
                  height={96}
                  unoptimized
                  className="h-9 w-auto max-w-full object-contain opacity-80 transition-opacity group-hover:opacity-100"
                />
              ) : (
                <span className="display text-xl">{s.name}</span>
              )}
            </span>
            <span className="flex flex-1 items-end justify-between gap-6 p-5 lg:p-6">
              <span>
                <span className="block font-semibold">{s.name}</span>
                <span className="mt-1 block text-sm text-gray-400">{s.about}</span>
              </span>
              <ArrowUpRight
                size={18}
                aria-hidden="true"
                className="shrink-0 text-gray-400 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </span>
            <span className="sr-only"> (opens {s.name}’s website)</span>
          </a>
        </li>
      ))}
      {invite && (
        <li>
          <Link
            href="/contact"
            className="group flex h-full min-h-60 flex-col justify-between border border-dashed border-white/20 p-5 transition-colors duration-300 hover:border-scarlet lg:p-6"
          >
            <span className="grid size-10 place-items-center border border-white/20 transition-colors group-hover:border-scarlet group-hover:bg-scarlet">
              <Plus size={18} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-semibold">Your organization</span>
              <span className="mt-1 block text-sm text-gray-400">
                Support students learning and building in this field. Start a conversation.
              </span>
            </span>
          </Link>
        </li>
      )}
    </ul>
  );
}
