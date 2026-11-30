"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";

export function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <SectionHeading title="ABOUT" index="01" />

      <div className="mt-10 flex flex-col gap-10 md:ml-[3.5rem] md:flex-row md:gap-14">
        <div data-reveal className="flex gap-6">
          <Image
            src="/icon.png"
            alt={a.name}
            width={140}
            height={140}
            priority
            className="size-[140px] shrink-0 object-cover"
          />
          <div className="self-start">
            <p className="text-3xl leading-tight font-bold">{a.name}</p>
            <p className="text-[11px] text-muted-foreground">{a.romaji}</p>
            <p className="mt-2 text-lg">TOKYO, JAPAN</p>
            <p className="mt-3 text-lg">{a.role}</p>
          </div>
        </div>

        <div data-reveal className="md:mt-3">
          <p className="text-[clamp(1.5rem,2.6vw,2.25rem)] leading-snug font-medium">
            {a.lead.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </p>
          <Button className="mt-6" asChild>
            <Link href="/about">{a.more}</Link>
          </Button>
        </div>
      </div>
    </Reveal>
  );
}
