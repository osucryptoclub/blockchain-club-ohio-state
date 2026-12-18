import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { ChannelIcon } from "@/components/channel-icon";
import { LogoLink, Seal } from "@/components/logo";
import { cohorts } from "@/content/cohorts";
import { channel, disclaimer, secondaryNavigation, site } from "@/content/site";

const columns = [
  {
    title: "Club",
    links: [
      { href: "/about", label: "About" },
      { href: "/general-body", label: "General Body" },
      { href: "/events", label: "Events" },
      { href: "/team", label: "Team" },
      { href: "/sponsors", label: "Partners" },
      { href: "/join", label: "Join the Club" },
    ],
  },
  {
    title: "Cohorts",
    links: [
      { href: "/cohorts", label: "Overview" },
      ...cohorts.map((c) => ({ href: `/cohorts/${c.slug}`, label: c.name })),
      { href: "/cohorts#interest", label: "Interest form" },
    ],
  },
  { title: "Explore", links: secondaryNavigation },
];

export function SiteFooter() {
  const open = site.channels.filter((c) => c.url);
  const github = channel("github");
  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="shell pt-16 pb-10 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <LogoLink>
              <span className="flex items-center gap-4">
                <Seal className="size-14" sizes="56px" />
                <span className="display text-lg leading-tight">
                  Blockchain Club
                  <span className="block text-scarlet">at Ohio State</span>
                </span>
              </span>
              <span className="sr-only">, home</span>
            </LogoLink>
            <p className="mt-6 max-w-[34ch] text-gray-400">{site.tagline}</p>
            {open.length > 0 && (
              <ul className="mt-6 flex gap-2">
                {open.map((c) => (
                  <li key={c.id}>
                    <a
                      href={c.url!}
                      rel="noopener"
                      aria-label={`${site.name} on ${c.label}`}
                      className="grid size-10 place-items-center border border-white/15 text-gray-200 transition-colors hover:border-scarlet hover:text-white"
                    >
                      <ChannelIcon id={c.id} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2 lg:first-of-type:col-start-7">
              <h2 className="eyebrow">{col.title}</h2>
              <ul className="mt-4">
                {col.links.map(({ href, label }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      className="inline-block py-1.5 text-[0.9375rem] text-gray-200 transition-colors hover:text-scarlet-light"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {(site.email || site.channels.some((c) => !c.url)) && (
          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-2 border-t border-white/10 pt-6 text-sm text-gray-400">
            {site.email && (
              <a href={`mailto:${site.email}`} className="link text-gray-200">
                {site.email}
              </a>
            )}
            {site.channels
              .filter((c) => !c.url)
              .map((c) => (
                <span key={c.id}>
                  {c.label} <span className="text-gray-600">· coming soon</span>
                </span>
              ))}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-4 border-t border-white/10 pt-6 lg:flex-row lg:items-start lg:justify-between">
          <p className="max-w-[88ch] text-xs leading-relaxed text-gray-400">{disclaimer}</p>
          <p className="meta shrink-0">
            © {site.name}
          </p>
        </div>
        {github.url && (
          <p className="mt-4">
            <a
            href={github.url}
            rel="noopener"
            className="meta inline-flex items-center gap-1.5 transition-colors hover:text-white"
          >
            Built by members, in the open <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          </p>
        )}
      </div>
    </footer>
  );
}
