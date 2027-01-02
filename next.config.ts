import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: plain files in `out/`, so any static host can serve the site.
  output: "export",
  images: {
    // Ready-made WebP widths in public/images, picked by the loader below.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 960, 1600],
    imageSizes: [480],
  },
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
