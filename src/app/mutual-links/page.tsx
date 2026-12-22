import { JsonLd } from "@/components/json-ld";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { LinkCard } from "@/components/link-card";
import Image from "next/image";
import { SITE_URL } from "@/lib/site-config";
import { PAGES, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { getMutualLinks } from "@/lib/site-meta";

export const metadata = pageMetadata(PAGES.mutualLinks);

const bannerImage = new URL("/Banner.png", SITE_URL).href;
const bannerHtml = `<a href="${SITE_URL.href}">
  <img src="${bannerImage}" alt="やーはりのサイト" width="300" height="140">
</a>`;

export default async function Page() {
  const links = await getMutualLinks();

  return (
    <PageShell>
      <JsonLd data={breadcrumbJsonLd(PAGES.mutualLinks)} />
      <SectionHeading title="MUTUAL LINKS" index="04" as="h1" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <LinkCard key={l.url} link={l} />
        ))}
      </div>
      <section className="mt-24">
        <SectionHeading title="SITE BANNER" index="05" />
        <div className="mt-10 grid gap-6 md:grid-cols-2 md:items-start">
          <a href={SITE_URL.href} className="block w-fit" aria-label="Yahari. | Portfolio">
            <Image src="/Banner.png" alt="やーはりのサイトバナー" width={300} height={140} />
          </a>
          <div>
            <p className="mb-3 text-sm">サイトにリンクする場合は、以下のHTMLをお使いください。</p>
            <pre className="overflow-x-auto border border-foreground p-4 text-xs leading-relaxed">
              <code>{bannerHtml}</code>
            </pre>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
