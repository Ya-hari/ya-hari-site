import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialList } from "@/components/social-list";

/** X / GitHub など、自分のリンク */
export function LinksSection() {
  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <SectionHeading title="LINKS" index="06" />
      <div className="mt-10 md:mr-[8.5rem] md:ml-[3.5rem]">
        <SocialList />
      </div>
    </Reveal>
  );
}
