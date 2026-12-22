import { renderOgImage } from "@/lib/og";
import { PAGES } from "@/lib/seo";

export const alt = `${PAGES.mutualLinks.title} | Yahari.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage(PAGES.mutualLinks);
}
