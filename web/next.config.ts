import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // shortcut: fotos servidas desde OlaClick hasta tener fotos propias en Supabase Storage
  images: {
    qualities: [75],
    remotePatterns: [{ protocol: "https", hostname: "assets.olaclick.app", pathname: "/companies/**" }],
  },
  // Permite abrir la web en desarrollo desde el celular en la misma red Wi‑Fi.
  allowedDevOrigins: ["192.168.1.3", "192.168.1.6", "192.168.1.12"],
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
