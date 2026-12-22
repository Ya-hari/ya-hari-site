"use client";

import { useCallback, useState } from "react";
import { Plus } from "lucide-react";
import { AnimatePresence } from "motion/react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { WorkDialog } from "@/components/work-dialog";
import { useLang } from "@/components/lang-provider";
import { cn } from "@/lib/utils";

/** images: リポジトリ URL → OGP 画像 URL。行を押すと詳細が開く */
export function WorksPage({ images = {} }: { images?: Record<string, string> }) {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const work = selected === null ? undefined : t.works[selected];

  return (
    <PageShell>
      <SectionHeading title="WORKS" index="03" as="h1" />
      <p data-reveal className="mt-4 text-lg md:ml-[3.5rem]">
        {t.worksIntro}
      </p>

      <ul className="mt-12 border-t border-foreground">
        {t.works.map((w, i) => (
          <li key={w.name} data-reveal>
            <button
              type="button"
              onClick={() => setSelected(i)}
              aria-haspopup="dialog"
              aria-label={lang === "ja" ? `${w.name} の詳細を開く` : `Open details of ${w.name}`}
              className={cn(
                "grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-4 border-b border-foreground px-2 py-6 text-left transition-colors md:px-4",
                i === 0 ? "bg-foreground text-background" : "hover:bg-foreground hover:text-background",
              )}
            >
              <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex flex-col gap-1">
                <span className="text-[clamp(2.5rem,8vw,7rem)] leading-none font-bold tracking-tight">{w.name}</span>
                <span className="text-sm">{w.body}</span>
              </span>
              <Plus className="size-8 self-start md:size-12" aria-hidden />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {work && selected !== null && (
          <WorkDialog
            key={work.name}
            work={work}
            index={selected}
            image={work.href ? images[work.href] : undefined}
            onClose={close}
          />
        )}
      </AnimatePresence>
    </PageShell>
  );
}
