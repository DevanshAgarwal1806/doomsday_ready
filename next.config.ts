import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: `next build` writes plain HTML/CSS/JS to `out/`,
  // which deploys as-is to Vercel (or any static host).
  output: "export",
  // Static export has no image server; posters come straight from TMDB's CDN.
  images: { unoptimized: true },
  // Not supported together with `output: 'export'`.
  cacheComponents: false,
  partialPrefetching: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
