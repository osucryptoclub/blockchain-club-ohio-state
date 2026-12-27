"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Seal } from "@/components/logo";
import { cohorts } from "@/content/cohorts";
import { joinLinks, navigation, site } from "@/content/site";

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname();
  // The mobile menu stays open only on the page it was opened on, so it
  // closes itself on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: boolean) => setOpenOn(next ? pathname : null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="gutter sticky top-0 z-40 border-b border-line bg-black">
      <nav aria-label="Main" className="shell-wide flex h-20 items-center gap-6">
        <Link href="/" className="mr-auto flex shrink-0 items-center gap-3">
          <Seal className="size-13" sizes="52px" eager />
          <span className="font-display text-h4 font-bold tracking-[0.06em] whitespace-nowrap uppercase max-[479px]:hidden">
            {site.shortName}
          </span>
          <span className="sr-only">, home</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navigation.map(({ href, label, cohorts: hasMenu }) => {
            const active = isActive(pathname, href);
            return (
              // The cohort dropdown opens on hover and on keyboard focus, with CSS only.
              <li key={href} className="group/menu relative">
                <Link
                  href={href}
                  aria-current={pathname === href ? "page" : undefined}
                  className={`group relative inline-flex items-center gap-1 px-3 py-2 font-mono text-small font-medium tracking-[0.12em] whitespace-nowrap uppercase transition-colors hover:text-white ${active ? "text-white" : "text-muted"}`}
                >
                  {label}
                  {hasMenu && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover/menu:rotate-180 group-focus-within/menu:rotate-180"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 bottom-0.5 h-0.5 origin-left bg-accent transition-transform duration-150 group-hover:scale-x-100 ${active ? "scale-x-100" : "scale-x-0"}`}
                  />
                </Link>
                {hasMenu && (
                  <ul className="invisible absolute top-full left-0 min-w-[210px] border border-line bg-raised py-2 opacity-0 transition-opacity duration-150 group-focus-within/menu:visible group-focus-within/menu:opacity-100 group-hover/menu:visible group-hover/menu:opacity-100">
                    {cohorts.map((c) => {
                      const current = pathname === `/cohorts/${c.slug}`;
                      return (
                        <li key={c.slug}>
                          <Link
                            href={`/cohorts/${c.slug}`}
                            aria-current={current ? "page" : undefined}
                            // Drop focus so the menu closes once the new page loads.
                            onClick={(e) => e.currentTarget.blur()}
                            className={`block border-l-2 px-4 py-3 font-mono text-micro tracking-[0.12em] uppercase transition-colors hover:bg-surface hover:text-white ${current ? "border-accent text-accent" : "border-transparent text-muted"}`}
                          >
                            {c.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>

        <a href={joinLinks.groupme} target="_blank" rel="noopener noreferrer" className="btn btn-solid px-5 py-3">
          Join
        </a>

        {site.email && (
          <a
            href={`mailto:${site.email}`}
            className="hidden border border-accent px-5 py-3 font-mono text-small font-semibold tracking-[0.12em] uppercase transition-colors hover:bg-scarlet hover:border-scarlet sm:inline-flex"
          >
            Contact
          </a>
        )}

        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-nav"
          className="grid size-10 shrink-0 cursor-pointer place-items-center border border-line lg:hidden"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d={open ? "M6 18 18 6M6 6l12 12" : "M4 7h16M4 12h16M4 17h16"} />
          </svg>
        </button>
      </nav>

      <ul id="mobile-nav" hidden={!open} className="-mx-[clamp(1rem,0.5rem+2.5vw,2rem)] border-t border-line bg-black pb-4 lg:hidden">
        {navigation.map(({ href, label, cohorts: hasMenu }) => {
          const current = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={current ? "page" : undefined}
                className={`block border-l-2 px-6 py-4 font-mono text-small tracking-[0.12em] uppercase ${current ? "border-accent text-white" : "border-transparent text-muted"}`}
              >
                {label}
              </Link>
              {hasMenu && (
                <ul className="pb-2">
                  {cohorts.map((c) => {
                    const sub = pathname === `/cohorts/${c.slug}`;
                    return (
                      <li key={c.slug}>
                        <Link
                          href={`/cohorts/${c.slug}`}
                          aria-current={sub ? "page" : undefined}
                          className={`block border-l-2 py-3 pr-6 pl-10 font-mono text-micro tracking-[0.12em] uppercase ${sub ? "border-accent text-accent" : "border-transparent text-muted"}`}
                        >
                          {c.name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </li>
          );
        })}
        {site.email && (
          <li>
            <a href={`mailto:${site.email}`} className="block border-l-2 border-transparent px-6 py-4 font-mono text-small tracking-[0.12em] text-muted uppercase">
              Contact
            </a>
          </li>
        )}
      </ul>
    </header>
  );
}
