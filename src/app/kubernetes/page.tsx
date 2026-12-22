import { JsonLd } from "@/components/json-ld";
import { KubernetesPage } from "@/components/kubernetes-page";
import { PAGES, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.kubernetes);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(PAGES.kubernetes)} />
      <KubernetesPage />
    </>
  );
}
