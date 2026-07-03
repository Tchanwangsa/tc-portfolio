import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // React <ViewTransition> integration — used for the vertical sheet
    // transition between home and the projects/about pages
    viewTransition: true,
  },
};

export default nextConfig;
