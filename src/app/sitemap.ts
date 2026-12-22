import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  // ビルドした日時を最終更新日とする（静的サイトなので、内容が変わるのはデプロイのときだけ）
  const lastModified = new Date();
  return [
    { url: new URL("/", SITE_URL).href, lastModified, changeFrequency: "weekly", priority: 1 },
    ...Object.values(PAGES).map((p) => ({
      url: new URL(p.path, SITE_URL).href,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: p.path === "/about" || p.path === "/works" ? 0.9 : 0.7,
    })),
  ];
}
