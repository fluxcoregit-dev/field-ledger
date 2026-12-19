import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  async redirects() {
    return [
      { source: "/privacy", destination: "/privacy-policy", permanent: true },
      {
        source: "/calculators/rideshare-driver-net",
        destination: "/calculators/rideshare-doordash-net-pay",
        permanent: true,
      },
      {
        source: "/calculators/openai-claude-token-cost",
        destination: "/calculators/openai-vs-claude-api-cost",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
