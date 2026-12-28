import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: false,
  },
  webpack: (config, { dev }) => {
    if (dev) {
      // Avoid Windows PackFileCacheStrategy ENOENT errors on .pack.gz files
      config.cache = { type: "memory" };
    }
    return config;
  },
};

export default nextConfig;
