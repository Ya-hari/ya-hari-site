import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { LinkCard } from "@/components/link-card";
import { getMutualLinks } from "@/lib/site-meta";

/** 相互リンク（説明は相手サイトのメタから取得） */
export async function MutualSection() {
  const links = await getMutualLinks();

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <SectionHeading title="MUTUAL LINKS" index="05" />
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:mr-[8.5rem] md:ml-[3.5rem] lg:grid-cols-4">
        {links.map((l) => (
          <LinkCard key={l.url} link={l} />
        ))}
      </div>
    </Reveal>
  );
}
