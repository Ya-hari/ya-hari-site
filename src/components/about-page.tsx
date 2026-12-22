"use client";

import Image from "next/image";
import { PageBody } from "@/components/page-body";
import { SectionHeading } from "@/components/section-heading";
import { useLang } from "@/components/lang-provider";
import { GithubGraph } from "@/components/github-graph";
import { technologies } from "@/lib/content";
import type { Contributions } from "@/lib/github-contrib";

export function AboutPage({ contrib }: { contrib: Contributions | null }) {
  const { t } = useLang();
  const a = t.about;

  return (
    <PageBody>
      <SectionHeading title="ABOUT" index="01" as="h1" />

      <div className="mt-10 flex flex-col gap-10 md:ml-[3.5rem] md:flex-row md:gap-16">
        <Image
          data-reveal
          src="/icon.png"
          alt={a.name}
          width={220}
          height={220}
          // ページを開いてすぐ見える画像なので、遅延読み込みをやめて先に取る
          loading="eager"
          fetchPriority="high"
          className="size-[220px] shrink-0 object-cover"
        />
        <dl className="flex-1 border-t border-foreground">
          {a.facts.map(([k, v]) => (
            <div
              key={k}
              data-reveal
              className="grid gap-1 border-b border-foreground py-4 sm:grid-cols-[10rem_1fr]"
            >
              <dt className="font-mono text-xs tracking-wide">{k}</dt>
              <dd className="text-lg leading-snug">{v}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div data-reveal className="mt-16 bg-foreground p-6 text-background md:p-10">
        <p className="font-mono text-xs tracking-wide">{a.stack}</p>
        <div className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
          {technologies.map((g) => (
            <div key={g.title}>
              <h3 className="font-mono text-[11px] tracking-wide opacity-60">{g.title}</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li
                    key={item}
                    className="border border-background/60 px-3 py-1 text-sm transition-colors hover:bg-background hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <GithubGraph data={contrib} />
    </PageBody>
  );
}
