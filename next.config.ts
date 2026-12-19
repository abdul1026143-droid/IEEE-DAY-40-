
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Allow access through your local network IP */
  allowedDevOrigins: ["192.168.57.102"],

  experimental: {
    agentFeedback: true,
  },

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

