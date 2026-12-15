import type { NextConfig } from "next";

// GitHub Pages serves this repo from the custom domain https://tuantv8.cv/
// (see public/CNAME), so CI builds need a static export at the root path —
// no basePath. Local development also runs at the root.
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  // cacheComponents is not supported with output: 'export' yet.
  cacheComponents: !isGitHubActions,
  partialPrefetching: !isGitHubActions,
  output: isGitHubActions ? "export" : undefined,
  trailingSlash: isGitHubActions,
  images: { unoptimized: true },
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
