import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

const variants = {
  /** Scarlet fill: the one primary action in a view. */
  primary:
    "border-scarlet bg-scarlet text-white hover:border-scarlet-dark hover:bg-scarlet-dark focus-visible:bg-scarlet-dark",
  /** White fill, for scarlet grounds. */
  inverse: "border-white bg-white text-black hover:bg-gray-200 hover:border-gray-200",
  /** Hairline outline that turns scarlet on hover. */
  outline: "border-white/25 text-white hover:border-scarlet-light hover:bg-white/[0.04]",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: "md" | "sm";
};

const isExternal = (href: string) => href.startsWith("http");

/** A square button. Arrows point out of the site for external links. */
export function Action({ href, children, variant = "primary", size = "md" }: Props) {
  const external = isExternal(href);
  const Icon = external ? ArrowUpRight : ArrowRight;
  const sizing = size === "sm" ? "min-h-10 px-4 text-[0.75rem]" : "min-h-12 px-6 text-[0.8125rem]";
  const className = `group inline-flex items-center gap-3 border font-semibold tracking-[0.08em] uppercase transition-colors duration-200 ${sizing} ${variants[variant]}`;
  const body = (
    <>
      {children}
      <Icon
        size={16}
        aria-hidden="true"
        className="shrink-0 transition-transform duration-300 ease-block group-hover:translate-x-0.5"
      />
    </>
  );
  return external || href.startsWith("mailto:") ? (
    <a href={href} className={className} {...(external && { rel: "noopener" })}>
      {body}
    </a>
  ) : (
    <Link href={href} className={className}>
      {body}
    </Link>
  );
}

/** An inline arrow link for secondary actions. */
export function TextLink({ href, children }: Omit<Props, "variant" | "size">) {
  const className =
    "group inline-flex items-center gap-2 text-[0.8125rem] font-semibold tracking-[0.08em] uppercase transition-colors hover:text-scarlet-light";
  const icon = "transition-transform duration-300 ease-block group-hover:translate-x-0.5";
  return isExternal(href) ? (
    <a href={href} className={className} rel="noopener">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" className={icon} />
    </a>
  ) : (
    <Link href={href} className={className}>
      {children}
      <ArrowRight size={15} aria-hidden="true" className={icon} />
    </Link>
  );
}
