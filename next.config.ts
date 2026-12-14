import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A production build can be sent to its own output directory, so it can run
  // while `next dev` is serving the same checkout without the two fighting
  // over .next. Unset in normal use, so the default is unchanged.
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  images: {
    // Only local, approved or clearly-labelled demo media is served.
    // No remote patterns are allowed: nothing is fetched from third parties.
    remotePatterns: [],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
