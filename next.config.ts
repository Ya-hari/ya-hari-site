import type { NextConfig } from "next";
import { GITHUB_IMAGE_HOSTS } from "./src/lib/image-hosts";
import { mutualLinks } from "./src/lib/site-meta";

/** site-meta.ts の mutualLinks にある外部画像を自動で許可する */
const remoteImages = mutualLinks
  .map((l) => l.image)
  .filter((src): src is string => !!src && /^https?:\/\//.test(src))
  .map((src) => new URL(src));

const nextConfig: NextConfig = {
  images: {
    // AVIF を優先し、対応していないブラウザには WebP を返す
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      ...remoteImages.map((u) => ({
        protocol: u.protocol.replace(":", "") as "http" | "https",
        hostname: u.hostname,
        port: u.port,
        pathname: u.pathname,
        search: u.search,
      })),
      // Works の OGP 画像（GitHub）。パスはリポジトリごとに変わるので、ホスト単位で許可する
      ...GITHUB_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname, pathname: "/**" })),
    ],
  },
};

export default nextConfig;
