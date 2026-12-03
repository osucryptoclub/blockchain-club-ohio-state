import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const nextConfig: NextConfig = {
  ...(isGitHubPages && {
    output: "export" as const,
    basePath,
    trailingSlash: true,
    images: { unoptimized: true },
  }),
  cacheComponents: !isGitHubPages,
  partialPrefetching: !isGitHubPages,
  poweredByHeader: false,
  devIndicators: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(!isGitHubPages && {
    // Cohort pages moved from term-based slugs to one page per cohort.
    // Static exports cannot redirect, so this applies to server builds only.
    async redirects() {
      return [
        { source: "/cohorts/builders-fall-2026", destination: "/cohorts/builders", permanent: true },
        { source: "/cohorts/research-fall-2026", destination: "/cohorts/research", permanent: true },
        { source: "/cohorts/investments-fall-2026", destination: "/cohorts/investment", permanent: true },
        { source: "/cohorts/marketing-fall-2026", destination: "/cohorts/growth", permanent: true },
      ];
    },
    async headers() {
      return [
        {
          source: "/(.*)",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          ],
        },
      ];
    },
  }),
};

export default nextConfig;
