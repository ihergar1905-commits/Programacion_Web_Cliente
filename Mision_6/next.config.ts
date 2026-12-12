import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Las fotos de las recetas vienen de TheMealDB: hay que dar permiso a ese dominio para usar <Image>
  images: {
    remotePatterns: [{ protocol: "https", hostname: "www.themealdb.com" }],
  },
  turbopack: {
    // Raíz del proyecto = esta carpeta (hay otro package-lock.json en la carpeta de arriba)
    root: path.join(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
