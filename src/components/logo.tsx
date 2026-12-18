import Image from "next/image";
import logo from "@/assets/club-logo.webp";

/**
 * The club's badge: the buckeye leaf and bitcoin with "The Blockchain Club".
 * Transparent outside the circle. Full-size master: src/assets/club-logo-full.png.
 */
export function Seal({ className = "", sizes, eager = false }: { className?: string; sizes: string; eager?: boolean }) {
  return (
    <span className={`block shrink-0 ${className}`}>
      <Image src={logo} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} className="size-full object-contain" />
    </span>
  );
}
