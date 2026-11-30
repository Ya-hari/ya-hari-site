import type { Metadata } from "next";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { SocialList } from "@/components/social-list";

export const metadata: Metadata = { title: "Links" };

export default function Page() {
  return (
    <PageShell>
      <SectionHeading title="LINKS" index="06" />
      <div className="mt-10">
        <SocialList />
      </div>
    </PageShell>
  );
}
