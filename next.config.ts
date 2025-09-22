import type { NextConfig } from "next";

// Skip env validation for now to allow running in Replit
// import "./lib/env";

const isDocker = process.env.IS_DOCKER === "true";
const isProd = process.env.NODE_ENV === "production";

const config: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [],
    unoptimized: !isDocker,
  },
  // Temporarily disable experimental features to fix module resolution
  // experimental: {
  //   ppr: true,
  //   reactCompiler: isProd,
  // },

  // Enable all hosts for Replit environment
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Frame-Options",
            value: "ALLOWALL",
          },
          {
            key: "Cache-Control",
            value: "no-cache, no-store, must-revalidate",
          },
        ],
      },
    ];
  },

  output: isDocker ? "standalone" : undefined,
};

export default config;
