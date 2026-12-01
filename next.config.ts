import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async headers() {
    const cacheHeaders = [
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
    ];
    return [
      { source: "/assets/:path*", headers: cacheHeaders },
      { source: "/gallery/:path*", headers: cacheHeaders },
      { source: "/hero/:path*", headers: cacheHeaders },
      { source: "/mesin/:path*", headers: cacheHeaders },
      { source: "/outlets/:path*", headers: cacheHeaders },
      { source: "/founder/:path*", headers: cacheHeaders },
    ];
  },
};

export default nextConfig;
