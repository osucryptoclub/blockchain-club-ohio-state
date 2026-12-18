import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="gutter relative grid min-h-[calc(100svh-5rem)] place-items-center py-24 text-center">
      <div aria-hidden="true" className="dot-grid" />
      <div className="relative">
        <p className="eyebrow">404</p>
        <h1 className="mb-8 font-display text-h1 font-bold tracking-[-0.03em] uppercase">Page not found</h1>
        <Link href="/" className="btn btn-solid">
          Return Home
        </Link>
      </div>
    </section>
  );
}
