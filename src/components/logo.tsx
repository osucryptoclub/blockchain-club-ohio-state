import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import logo from "@/assets/club-logo.png";

/** The club's logo: the block O with a bitcoin. Transparent background. */
export function Seal({ className = "", sizes, eager = false }: { className?: string; sizes: string; eager?: boolean }) {
  return (
    <span className={`block shrink-0 ${className}`}>
      <Image src={logo} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} className="size-full object-contain" />
    </span>
  );
}

/** The logo's link home. */
export function LogoLink({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <Link href="/" onClick={onClick} className="block w-fit">
      {children}
    </Link>
  );
}

/** Club mark: four paths crossing a ring, with a block where they meet. Original artwork. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" className={className} fill="none" stroke="currentColor" aria-hidden="true">
      <ellipse cx="24" cy="16" rx="21.5" ry="13.5" strokeWidth="2.75" />
      <path
        strokeWidth="1.75"
        d="M12.9 4.5 44.4 20.2M3.6 11.8 35.1 27.5M3.6 20.2 35.1 4.5M12.9 27.5 44.4 11.8"
      />
      <path fill="currentColor" stroke="none" d="M24 10 36 16 24 22 12 16z" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-3">
      <Seal className="size-10" sizes="40px" eager />
      <span className="leading-none">
        <span className="display block text-[0.9375rem] tracking-[0.02em]">Blockchain Club</span>
        <span className="meta mt-1 block text-[0.625rem] text-gray-400">at Ohio State</span>
        <span className="sr-only">, home</span>
      </span>
    </span>
  );
}
