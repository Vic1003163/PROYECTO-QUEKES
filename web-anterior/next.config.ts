import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // shortcut: fotos servidas desde OlaClick hasta tener fotos propias en Supabase Storage
  images: {
    qualities: [75],
    remotePatterns: [{ protocol: "https", hostname: "assets.olaclick.app", pathname: "/companies/**" }],
  },
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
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
