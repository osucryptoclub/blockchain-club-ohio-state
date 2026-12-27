import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";

/** A solid button to an outside link, opened in a new tab. */
export function JoinButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
      {children}
      <Arrow />
    </a>
  );
}
