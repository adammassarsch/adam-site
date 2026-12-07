import type { NextConfig } from "next";

// Override with MOTESFORBEREDELSEN_URL=http://127.0.0.1:8123 to test against a local copy.
const MOTESFORBEREDELSEN = process.env.MOTESFORBEREDELSEN_URL ?? "https://motesforberedelsen-exempel.vercel.app";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Three root layouts and no app/layout.tsx: unknown URLs need app/global-not-found.tsx.
    globalNotFound: true,
  },
  // /video/<company> serves /video, so each outreach email gets its own path in Vercel's stats.
  // /motesforberedelse serves the Mötesförberedelsen work sample from its own Vercel project
  // (repo-external, by direct link only). That project serves every file under /motesforberedelse/
  // and sends its own noindex, so it stays out of search engines. Not in the menu or the sitemap.
  async rewrites() {
    return [
      { source: "/video/:ref", destination: "/video" },
      { source: "/motesforberedelse", destination: `${MOTESFORBEREDELSEN}/` },
      { source: "/motesforberedelse/:path*", destination: `${MOTESFORBEREDELSEN}/motesforberedelse/:path*` },
    ];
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
