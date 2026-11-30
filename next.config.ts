import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "montblank.fun",
        port: "",
        pathname: "/banners/normal.png",
        search: "",
      },
    ],
  },
};

export default nextConfig;
