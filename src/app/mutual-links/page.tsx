import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { LinkCard } from "@/components/link-card";
import { getMutualLinks } from "@/lib/site-meta";

export const metadata: Metadata = { title: "Mutual Links" };

export default async function Page() {
  const links = await getMutualLinks();

  return (
    <PageShell>
      <SectionHeading title="MUTUAL LINKS" index="05" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {links.map((l) => (
          <LinkCard key={l.url} link={l} />
        ))}
      </div>
    </PageShell>
  );
}
