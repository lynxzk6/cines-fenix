import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.FENIX_STATIC_EXPORT === "1" ? "export" : undefined,
  trailingSlash: true,
  poweredByHeader: false,
  devIndicators: false,
  images: {
    formats: ["image/avif", "image/webp"],
    unoptimized: process.env.FENIX_STATIC_EXPORT === "1",
  },
};

export default nextConfig;
