import type { NextConfig } from "next";

// Empty for local development. The root build sets it to "/design3" for deployment.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(basePath ? { basePath, output: "export" as const } : {}),
  // Keep the preview clean when showing the site.
  devIndicators: false,
  // This app has its own lockfile; don't look for one further up.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
