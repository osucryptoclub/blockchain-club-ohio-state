import Image from "next/image";
import logo from "@/assets/club-logo.png";

/** The club's logo: the block O with a bitcoin. Transparent background. */
export function Seal({ className = "", sizes, eager = false }: { className?: string; sizes: string; eager?: boolean }) {
  return (
    <span className={`block shrink-0 ${className}`}>
      <Image src={logo} alt="" sizes={sizes} loading={eager ? "eager" : "lazy"} className="size-full object-contain" />
    </span>
  );
}
