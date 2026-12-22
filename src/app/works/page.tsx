import { JsonLd } from "@/components/json-ld";
import { WorksPage } from "@/components/works-page";
import { content } from "@/lib/content";
import { PAGES, breadcrumbJsonLd, pageMetadata, worksJsonLd } from "@/lib/seo";
import { getWorkImages } from "@/lib/site-meta";

export const metadata = pageMetadata(PAGES.works);

export default async function Page() {
  // 詳細を開いたときの画像（ホームと同じく 1 日キャッシュ）
  const images = await getWorkImages(content.ja.works.map((w) => w.href));

  return (
    <>
      <JsonLd data={worksJsonLd(images)} />
      <JsonLd data={breadcrumbJsonLd(PAGES.works)} />
      <WorksPage images={images} />
    </>
  );
}
