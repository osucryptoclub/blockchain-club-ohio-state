import type { ReactNode } from "react";
import { Arrow } from "@/components/icons";

/** A button to an outside link. Until the link is added, it shows as "link coming soon" and can't be clicked. */
export function JoinButton({ href, children }: { href: string | null; children: ReactNode }) {
  if (!href) {
    return (
      <span className="btn border border-dashed border-line-strong text-muted max-sm:whitespace-normal">
        {children}: link coming soon
      </span>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
      {children}
      <Arrow />
    </a>
  );
}
