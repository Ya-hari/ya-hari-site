import { ContactPage } from "@/components/contact-page";
import { JsonLd } from "@/components/json-ld";
import { PAGES, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.contact);

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(PAGES.contact)} />
      <ContactPage />
    </>
  );
}
