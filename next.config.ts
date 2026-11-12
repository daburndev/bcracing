import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // CLAUDE.md is the agent instructions file; don't let `next dev` generate AGENTS.md.
  agentRules: false,
  // Keeps the dev badge out of `npm run shots` screenshots.
  devIndicators: false,
  // Inlined at build so the footer © year needs no runtime clock (keeps every page fully static).
  env: { BUILD_YEAR: String(new Date().getFullYear()) },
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
