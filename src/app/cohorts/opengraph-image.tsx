import { socialImage } from "@/lib/social";

export { contentType, size } from "@/lib/social";
export const alt = "Find your people. Builders, Investment, Research, and Growth.";

export default function Image() {
  return socialImage("Find your\npeople.", "Builders, Investment, Research, and Growth.", undefined, { eyebrow: "Cohorts" });
}
