"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type CSSProperties } from "react";
import { CohortsMenu } from "@/components/cohorts-menu";
import { LogoLink, Wordmark } from "@/components/logo";
import { navigation } from "@/content/site";
import { orderedCohorts } from "@/lib/roster";

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const pathname = usePathname();
  const menu = useRef<HTMLDialogElement>(null);
  const close = () => menu.current?.close();

  return (
    <header className="site-header sticky top-0 z-40 border-b border-white/10 bg-ink/85 text-white backdrop-blur-xl backdrop-saturate-150">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
        <LogoLink>
          <Wordmark />
        </LogoLink>

        <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
          {navigation.map(({ href, label, menu }) =>
            menu === "cohorts" ? (
              <CohortsMenu key={href} label={label} />
            ) : (
              <Link
                key={href}
                href={href}
                aria-current={isCurrent(pathname, href) ? "page" : undefined}
                className="group relative py-2 text-[0.75rem] font-semibold tracking-[0.12em] text-gray-400 uppercase transition-colors hover:text-white aria-[current=page]:text-white"
              >
                {label}
                <span
                  aria-hidden="true"
                  className="absolute -bottom-px left-0 h-0.5 w-full origin-left scale-x-0 bg-scarlet transition-transform duration-300 ease-block group-hover:scale-x-100 group-aria-[current=page]:scale-x-100"
                />
              </Link>
            ),
          )}
          <Link
            href="/join"
            aria-current={pathname === "/join" ? "page" : undefined}
            className="ml-2 inline-flex min-h-10 items-center border border-scarlet bg-scarlet px-5 text-[0.75rem] font-semibold tracking-[0.12em] uppercase transition-colors hover:border-scarlet-dark hover:bg-scarlet-dark"
          >
            Join the Club
          </Link>
        </nav>

        <button
          type="button"
          aria-label="Open menu"
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
          className="-mr-2 grid size-11 cursor-pointer place-items-center xl:hidden"
        >
          <Menu aria-hidden="true" />
        </button>
      </div>
      <span aria-hidden="true" className="progress absolute inset-x-0 -bottom-px h-px bg-scarlet" />

      <dialog
        ref={menu}
        aria-label="Menu"
        className="m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-ink text-white backdrop:bg-black/60"
      >
        <div className="shell flex h-[4.5rem] items-center justify-between border-b border-white/10">
          <LogoLink onClick={close}>
            <Wordmark />
          </LogoLink>
          <button
            type="button"
            aria-label="Close menu"
            onClick={close}
            className="-mr-2 grid size-11 cursor-pointer place-items-center"
          >
            <X aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="shell flex flex-col pt-4 pb-10">
          {navigation.map(({ href, label, menu }, i) => (
            <div key={href} className="menu-item border-b border-white/10" style={{ "--i": i } as CSSProperties}>
              <Link
                href={href}
                onClick={close}
                aria-current={isCurrent(pathname, href) ? "page" : undefined}
                className="flex items-baseline gap-4 py-4 aria-[current=page]:text-scarlet-light"
              >
                <span className="meta w-6">{String(i + 1).padStart(2, "0")}</span>
                <span className="display text-[1.625rem] leading-none">{label}</span>
              </Link>
              {menu === "cohorts" && (
                <ul className="grid grid-cols-2 gap-x-4 pb-4 pl-10">
                  {orderedCohorts.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/cohorts/${c.slug}`}
                        onClick={close}
                        aria-current={pathname === `/cohorts/${c.slug}` ? "page" : undefined}
                        className="flex items-center gap-2.5 py-1.5 text-gray-200 aria-[current=page]:text-scarlet-light"
                      >
                        <span aria-hidden="true" className="size-1.5 bg-scarlet" />
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link
            href="/join"
            onClick={close}
            style={{ "--i": navigation.length } as CSSProperties}
            className="menu-item mt-8 flex items-center justify-between bg-scarlet px-6 py-4 font-semibold tracking-[0.08em] uppercase"
          >
            Join the Club
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </nav>
      </dialog>
    </header>
  );
}
