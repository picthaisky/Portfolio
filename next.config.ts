import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/site";

const nextConfig: NextConfig = {
  // Fully static site: deployable to any static host (Vercel, GitHub Pages, S3, Nginx).
  output: "export",
  trailingSlash: true,
  basePath: BASE_PATH,
  experimental: {
    // The root layout lives under the dynamic [locale] segment, so unmatched URLs need a standalone 404 page.
    globalNotFound: true,
  },
  images: { unoptimized: true },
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
