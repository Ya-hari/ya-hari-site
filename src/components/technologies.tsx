import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { technologies } from "@/lib/content";

export function Technologies() {
  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <SectionHeading title="TECHNOLOGIES" index="02" />

      <div className="mt-10 grid gap-x-8 gap-y-14 sm:grid-cols-2 md:ml-[3.5rem] lg:grid-cols-3">
        {technologies.map((group) => (
          <div key={group.title} data-reveal>
            <h3 className="text-3xl leading-tight font-extrabold tracking-tight">{group.title}</h3>
            <ul className="mt-1 text-lg leading-snug">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Reveal>
  );
}
