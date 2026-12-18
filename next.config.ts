import path from "node:path";

import type { NextConfig } from "next";

// Server-side address of the FastAPI backend, read at build time
const BACKEND_URL = (process.env.BACKEND_URL ?? "http://localhost:8000").replace(
  /\/+$/,
  "",
);

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Royalty-free Unsplash photography used for occasion imagery
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  // Serves the backend from this site's own origin, so its auth cookie belongs to
  // this domain and proxy.ts can see it. Used when NEXT_PUBLIC_API_BASE_URL=/api.
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${BACKEND_URL}/:path*` }];
  },
  turbopack: {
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
