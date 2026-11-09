import type { NextConfig } from "next";

// GitHub Pages project sites live at https://<owner>.github.io/<repo>/, so the build needs a base path.
// The Pages workflow sets GITHUB_PAGES=true. Local development and other hosts keep the normal server build.
const isGithubPages = process.env.GITHUB_PAGES === "true";
const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
const basePath = isGithubPages && repoName ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  ...(isGithubPages ? { output: "export" as const } : {}),
  basePath,
  // Read by lib/site.ts so unoptimized images get the same prefix as the routes.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Static export has no image optimization server; the WebP files are already optimized.
  images: { unoptimized: isGithubPages },
  // Cache Components (partial prerendering) cannot be combined with static export.
  cacheComponents: !isGithubPages,
  partialPrefetching: !isGithubPages,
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
