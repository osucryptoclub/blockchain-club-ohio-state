import { socialImage } from "@/lib/social";

export { contentType, size } from "@/lib/social";
export const alt = "Built for what’s next. Who we are and what we are here to do.";

export default function Image() {
  return socialImage("Built for\nwhat’s next.", "Who we are and what we are here to do.", undefined, { eyebrow: "About the club" });
}
