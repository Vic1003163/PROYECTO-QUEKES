import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Web estática para Cloudflare Pages (2026-12-03): `npm run build` deja la página lista en out/.
  output: "export",
  // shortcut: fotos servidas desde OlaClick hasta tener fotos propias en Supabase Storage
  images: {
    unoptimized: true, // sin servidor no hay quien achique las fotos; ya están en .webp livianos
    qualities: [75],
    remotePatterns: [{ protocol: "https", hostname: "assets.olaclick.app", pathname: "/companies/**" }],
  },
  // Permite abrir la web en desarrollo desde el celular en la misma red Wi‑Fi.
  allowedDevOrigins: ["192.168.1.3", "192.168.1.6", "192.168.1.12", "172.20.10.9"],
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
