import { site } from "@/content/site";
import { socialImage } from "@/lib/social";

export { contentType, size } from "@/lib/social";
export const alt = "Blockchain Club at Ohio State. Learn crypto. Build it. Lead it.";

export default function Image() {
  return socialImage("Learn crypto.\nBuild it.\nLead it.", site.tagline);
}
