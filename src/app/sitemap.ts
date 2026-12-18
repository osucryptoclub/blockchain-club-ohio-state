import type { MetadataRoute } from "next";
import { cohorts } from "@/content/cohorts";
import { navigation } from "@/content/site";
import { siteUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", ...navigation.map((n) => n.href), ...cohorts.map((c) => `/cohorts/${c.slug}`)];
  return paths.map((path) => ({ url: `${siteUrl}${path}` }));
}
