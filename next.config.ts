import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Accept-CH",
            value: "Sec-CH-UA-Platform, Sec-CH-UA-Arch, Sec-CH-UA-Mobile, Sec-CH-UA-Bitness",
          },
          {
            key: "Critical-CH",
            value: "Sec-CH-UA-Platform, Sec-CH-UA-Arch",
          },
          {
            key: "Referrer-Policy",
            value: "no-referrer",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
