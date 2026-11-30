"use client";

import { ArrowUpRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { useLang } from "@/components/lang-provider";
import { cn } from "@/lib/utils";

export function WorksPage() {
  const { t } = useLang();

  return (
    <PageShell>
      <SectionHeading title="WORKS" index="03" />
      <p data-reveal className="mt-4 text-lg md:ml-[3.5rem]">
        {t.worksIntro}
      </p>

      <ul className="mt-12 border-t border-foreground">
        {t.works.map((w, i) => {
          const row = (
            <>
              <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex flex-col gap-1">
                <span className="text-[clamp(2.5rem,8vw,7rem)] leading-none font-bold tracking-tight">
                  {w.name}
                </span>
                <span className="text-sm">{w.body}</span>
              </span>
              {w.href && <ArrowUpRight className="size-8 self-start md:size-12" aria-hidden />}
            </>
          );
          const cls = cn(
            "grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-foreground px-2 py-6 md:px-4",
            i === 0 ? "bg-foreground text-background" : "hover:bg-foreground hover:text-background",
          );
          return (
            <li key={w.name} data-reveal>
              {w.href ? (
                <a href={w.href} target="_blank" rel="noreferrer" className={cn(cls, "transition-colors")}>
                  {row}
                </a>
              ) : (
                <div className={cls}>{row}</div>
              )}
            </li>
          );
        })}
      </ul>
    </PageShell>
  );
}
