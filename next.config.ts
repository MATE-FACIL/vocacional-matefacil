import type { NextConfig } from 'next';

// Sitio estático: `pnpm build` deja en out/ todo lo que se sube al hosting del subdominio.
const nextConfig: NextConfig = {
  output: 'export', trailingSlash: true,
  images: { unoptimized: true },
  // Hay otros proyectos con lockfile en carpetas superiores: se fija la raíz a esta carpeta.
  turbopack: { root: __dirname },
};

export default nextConfig;
