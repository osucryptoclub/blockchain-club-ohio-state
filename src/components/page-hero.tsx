import type { CSSProperties, ReactNode } from "react";
import { Mark } from "@/components/logo";
import { Eyebrow } from "@/components/section";

type Props = {
  title: string;
  /** The last words of the title, set in scarlet. */
  accent?: string;
  eyebrow?: string;
  children: ReactNode;
  action?: ReactNode;
  /** Content for the right-hand column, such as a photo. */
  aside?: ReactNode;
  /** Kept for older pages; every hero now shares one ground. */
  tone?: "night" | "day";
};

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

/** Opener shared by every inner page. */
export function PageHero({ title, accent, eyebrow, children, action, aside }: Props) {
  return (
    <section className="relative isolate overflow-hidden border-b border-white/10">
      <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10" />
      <div
        aria-hidden="true"
        className="absolute -top-40 -left-40 -z-10 size-[42rem] bg-[radial-gradient(circle,rgb(187_0_0/0.16),transparent_65%)]"
      />
      {!aside && (
        <Mark className="pointer-events-none absolute top-1/2 right-[-6rem] -z-10 hidden w-[44rem] -translate-y-1/2 text-white/[0.035] lg:block xl:right-[max(-6rem,calc((100vw-82rem)/2-4rem))]" />
      )}
      <div
        className={`shell grid gap-12 pt-20 pb-16 lg:pt-28 lg:pb-24 ${aside ? "lg:grid-cols-12 lg:items-end lg:gap-16" : ""}`}
      >
        <div className={aside ? "lg:col-span-7" : ""}>
          {eyebrow && <Eyebrow className="enter mb-6">{eyebrow}</Eyebrow>}
          <h1 className="enter display max-w-[16ch] text-title" style={delay(60)}>
            {title}
            {accent && (
              <>
                {" "}
                <span className="text-scarlet">{accent}</span>
              </>
            )}
          </h1>
          <div className="enter mt-8 max-w-[52ch] text-lead text-gray-200" style={delay(140)}>
            {children}
          </div>
          {action && (
            <div className="enter mt-10 flex flex-wrap gap-3" style={delay(220)}>
              {action}
            </div>
          )}
        </div>
        {aside && (
          <div className="enter lg:col-span-5" style={delay(200)}>
            {aside}
          </div>
        )}
      </div>
    </section>
  );
}
