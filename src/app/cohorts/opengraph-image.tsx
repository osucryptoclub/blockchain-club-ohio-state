import { socialImage } from "@/lib/social";

export { contentType, size } from "@/lib/social";
export const alt = "Four cohorts. One club. Builders, Investment, Research, and Growth.";

export default function Image() {
  return socialImage("Four cohorts. One club.", "Builders, Investment, Research, and Growth.");
}
