import type { MetadataRoute } from "next";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_TITLE,
    short_name: SITE_NAME,
    description: SITE_DESCRIPTION,
    lang: "ja",
    start_url: "/",
    display: "standalone",
    background_color: "#f9f9f8",
    theme_color: "#050506",
    icons: [{ src: "/icon.png", sizes: "500x500", type: "image/png", purpose: "any" }],
  };
}
