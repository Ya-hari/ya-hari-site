import { AboutPage } from "@/components/about-page";
import { JsonLd } from "@/components/json-ld";
import { getContributions } from "@/lib/github-contrib";
import { PAGES, breadcrumbJsonLd, pageMetadata, profilePageJsonLd } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.about);

export default async function Page() {
  return (
    <>
      <JsonLd data={profilePageJsonLd()} />
      <JsonLd data={breadcrumbJsonLd(PAGES.about)} />
      <AboutPage contrib={await getContributions("Ya-hari")} />
    </>
  );
}
