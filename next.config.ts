import type { NextConfig } from "next";
import { mutualLinks } from "./src/lib/site-meta";

/** site-meta.ts の mutualLinks にある外部画像を自動で許可する */
const remoteImages = mutualLinks
  .map((l) => l.image)
  .filter((src): src is string => !!src && /^https?:\/\//.test(src))
  .map((src) => new URL(src));

const nextConfig: NextConfig = {
  images: {
    remotePatterns: remoteImages.map((u) => ({
      protocol: u.protocol.replace(":", "") as "http" | "https",
      hostname: u.hostname,
      port: u.port,
      pathname: u.pathname,
      search: u.search,
    })),
  },
};

export default nextConfig;
