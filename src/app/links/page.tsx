import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { SocialList } from "@/components/social-list";
import { PAGES, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata(PAGES.links);

export default function Page() {
  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd(PAGES.links)} />
      <SectionHeading title="LINKS" index="05" as="h1" />
      <div className="mt-10">
        <SocialList />
      </div>
    </PageShell>
  );
}
