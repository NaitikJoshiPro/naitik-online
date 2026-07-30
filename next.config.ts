import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // Hides the dev-only overlay badge. Never rendered in production either way.
  devIndicators: false,
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
