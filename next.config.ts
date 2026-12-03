import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Cohort pages moved from term-based slugs to one page per cohort.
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
};

export default nextConfig;
