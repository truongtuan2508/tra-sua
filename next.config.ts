import type { NextConfig } from "next";

// GitHub Pages serves this repo from https://truongtuan2508.github.io/tra-sua/
// so CI builds need a static export under the /tra-sua base path, while local
// development keeps running at the root.
const isGitHubActions = process.env.GITHUB_ACTIONS === "true";

const nextConfig: NextConfig = {
  // cacheComponents is not supported with output: 'export' yet.
  cacheComponents: !isGitHubActions,
  partialPrefetching: !isGitHubActions,
  output: isGitHubActions ? "export" : undefined,
  basePath: isGitHubActions ? "/tra-sua" : "",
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
