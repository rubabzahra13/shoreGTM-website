import type { NextConfig } from "next";

// Empty for local development. The root build sets it to "/design1" for deployment.
const basePath = process.env.BASE_PATH ?? "";

// A static export has no image server, so images are served as they are. Files in
// public/ are requested from the root and mapped to this app by ../vercel.json.
const nextConfig: NextConfig = basePath
  ? { basePath, output: "export", images: { unoptimized: true } }
  : {};

export default nextConfig;
