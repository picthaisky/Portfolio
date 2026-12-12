import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Fully static site: deployable to any static host (Vercel, GitHub Pages, S3, Nginx).
  output: "export",
  trailingSlash: true,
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
