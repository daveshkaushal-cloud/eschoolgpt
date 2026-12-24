import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-contained production server for deployment (server.js + traced deps).
  // Does not affect `next dev`.
  output: "standalone",
  reactStrictMode: true,
  // The sandbox serves the site through dynamic preview hosts on space-z.ai;
  // without this, the dev server blocks cross-origin dev resources (fonts,
  // original stack frames, HMR) when the site is opened from the preview URL.
  allowedDevOrigins: ["https://*.space-z.ai"],
  images: {
    // All imagery is served locally from /public for reliability and speed.
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
