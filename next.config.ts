import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Images are served as-is and never go through Vercel's optimiser: compress them before adding them.
  images: { unoptimized: true },
};

export default nextConfig;
