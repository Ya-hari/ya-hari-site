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
      {
        protocol: "https",
        hostname: "irumi.irumination.com",
        port: "",
        pathname: "/banner.png",
        search: "",
      },
    ],
  },
};

export default nextConfig;
