import type { ReactNode } from "react";
import { Action } from "@/components/action";

/** Section grounds. Every page alternates between ink and coal, with scarlet for emphasis. */
const tones = {
  black: "bg-ink text-white",
  coal: "bg-coal text-white",
  scarlet: "bg-scarlet-dark text-white",
  /** Older names, kept so every page shares the night palette. */
  paper: "bg-coal text-white",
  mist: "bg-ink text-white",
};
export type Tone = keyof typeof tones;

/** The small mono label above a heading, led by the scarlet block. */
export function Eyebrow({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`eyebrow flex items-center gap-2.5 ${className}`}>
      <span aria-hidden="true" className="size-1.5 shrink-0 bg-current" />
      {children}
    </p>
  );
}

/** Eyebrow, heading, and an optional intro, with an action on the right. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  action,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  action?: ReactNode;
  id?: string;
}) {
  return (
    <header className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-8">
        {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
        <h2 id={id} className="rise wide text-heading">
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-[58ch] text-lead text-gray-400">{intro}</p>}
      </div>
      {action && <div className="flex flex-wrap gap-x-8 gap-y-3 lg:col-span-4 lg:justify-end">{action}</div>}
    </header>
  );
}

/** Two-column section: heading on the left, content on the right. */
export function Split({
  title,
  eyebrow,
  children,
  tone = "black",
  id,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section id={id} className={`band border-t border-white/10 ${tones[tone]}`}>
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
          {eyebrow && <Eyebrow className="mb-5">{eyebrow}</Eyebrow>}
          <h2 className="wide text-heading">{title}</h2>
        </div>
        <div className="min-w-0 lg:col-span-8">{children}</div>
      </div>
    </section>
  );
}

/** Full-width section with its heading above the content. */
export function Band({
  title,
  eyebrow,
  intro,
  children,
  tone = "black",
  id,
}: {
  title: string;
  eyebrow?: string;
  intro?: ReactNode;
  children: ReactNode;
  tone?: Tone;
  id?: string;
}) {
  return (
    <section id={id} className={`band border-t border-white/10 ${tones[tone]}`}>
      <div className="shell">
        <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        {children}
      </div>
    </section>
  );
}

export type Entry = { title: string; text: string };

/** Ruled list of titles and descriptions. */
export function Rows({
  items,
  ordered = false,
  heading: Heading = "h3",
}: {
  items: Entry[];
  ordered?: boolean;
  heading?: "h3" | "h4";
}) {
  const List = ordered ? "ol" : "ul";
  return (
    <List className="border-t border-white/10">
      {items.map(({ title, text }, i) => (
        <li
          key={title}
          className="rise grid gap-x-10 gap-y-2 border-b border-white/10 py-7 sm:grid-cols-[15rem_minmax(0,1fr)] sm:items-baseline"
        >
          <Heading className="flex items-baseline gap-4 text-subhead font-semibold tracking-tight">
            {ordered && <span className="meta text-scarlet-light">{String(i + 1).padStart(2, "0")}</span>}
            {title}
          </Heading>
          <p className="max-w-[58ch] text-gray-400">{text}</p>
        </li>
      ))}
    </List>
  );
}

const columns = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 xl:grid-cols-4",
};

/** Hairline grid of statements, numbered like blocks in a chain. */
export function Cells({ items, columns: count = 3 }: { items: Entry[]; columns?: keyof typeof columns }) {
  return (
    <ul className={`grid border-t border-l border-white/10 ${columns[count]}`}>
      {items.map(({ title, text }, i) => (
        <li
          key={title}
          className="group relative flex flex-col border-r border-b border-white/10 p-6 transition-colors duration-300 hover:bg-white/[0.03] lg:p-8"
        >
          <span
            aria-hidden="true"
            className="absolute top-0 left-0 h-px w-0 bg-scarlet transition-[width] duration-500 ease-block group-hover:w-full"
          />
          <span className="meta">
            <span className="text-scarlet-light">#</span>
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="wide mt-10 text-cell lg:mt-14">{title}</h3>
          <p className="mt-3 max-w-[40ch] text-[0.9375rem] text-gray-400">{text}</p>
        </li>
      ))}
    </ul>
  );
}

/** Keyword chips. */
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="meta border border-white/15 px-2.5 py-1.5 text-gray-200">
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Figures in a row, divided by hairlines. Every value must come from the content files. */
export function Stats({ items }: { items: { value: string; label: string; note: string }[] }) {
  return (
    <dl className="grid grid-cols-2 border-t border-white/10 lg:grid-cols-4">
      {items.map(({ value, label, note }, i) => (
        <div
          key={label}
          className={`border-b border-white/10 py-8 pr-6 lg:border-b-0 lg:py-10 lg:pl-8 ${i % 2 === 1 ? "border-l pl-6" : ""} ${i > 0 ? "lg:border-l" : "lg:pl-0"}`}
        >
          <dt className="sr-only">{label}</dt>
          <dd>
            <span className="display block text-[clamp(2.5rem,5vw,4rem)] leading-none text-scarlet">
              {value}
            </span>
            <span className="mt-4 block font-semibold">{label}</span>
            <span className="mt-1 block text-sm text-gray-400">{note}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Closing prompt used at the end of pages. */
export function Closing({
  title,
  href,
  label,
  secondary,
}: {
  title: string;
  href: string;
  label: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden border-t border-white/10 bg-ink">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(70rem_28rem_at_50%_120%,rgb(187_0_0/0.45),transparent_70%)]"
      />
      <div aria-hidden="true" className="grid-ground absolute inset-0 -z-10" />
      <div className="shell flex flex-col items-start gap-10 py-24 lg:flex-row lg:items-end lg:justify-between lg:py-32">
        <div>
          <Eyebrow className="mb-5">Get involved</Eyebrow>
          <h2 className="rise display max-w-[18ch] text-[clamp(2.25rem,5vw,4.25rem)] leading-[0.95]">{title}</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Action href={href}>{label}</Action>
          {secondary && (
            <Action href={secondary.href} variant="outline">
              {secondary.label}
            </Action>
          )}
        </div>
      </div>
    </section>
  );
}
