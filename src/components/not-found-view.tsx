"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PageShell } from "@/components/page-shell";
import { DragBack } from "@/components/drag-back";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { motion } from "motion/react";
import type { Lang } from "@/lib/content";

const enter = { duration: 0.9, ease: [0.16, 1, 0.3, 1] } as const;

const copy = {
  ja: {
    lead: "お探しのページは見つかりませんでした。",
    sub: "URL が間違っているか、ページが移動・削除された可能性があります。",
  },
  en: {
    lead: "This page could not be found.",
    sub: "The URL may be wrong, or the page may have been moved or removed.",
  },
} satisfies Record<Lang, unknown>;

/** 404。両端の 4 と、0 の上の四角はつかんで投げられる（離すと戻る） */
export function NotFoundView() {
  const { lang } = useLang();
  const c = copy[lang];
  const raw = usePathname();
  // 日本語の URL も読めるように戻す（壊れた %xx なら元のまま）
  let path = raw;
  try {
    path = decodeURI(raw);
  } catch {}

  return (
    <PageShell>
      <p className="font-mono text-xs tracking-wide">ERROR / NOT FOUND</p>

      <h1
        aria-label="404"
        className="mt-4 flex text-[clamp(6rem,30vw,26rem)] leading-[0.85] font-extrabold tracking-[-0.05em] select-none"
      >
        {["4", "0", "4"].map((d, i) =>
          i === 1 ? (
            // 真ん中の 0 は動かさず、上の四角だけつかめる（ヒーローの HA と同じ作り）。
            // 四角は白 + mix-blend-difference で、重なったところの色を反転する。
            // 入れ物に opacity / transform を付けると反転がその中に閉じるので、動かすのは文字と四角だけにする
            <span key={i} aria-hidden className="relative inline-block px-[0.04em]">
              <motion.span
                className="inline-block"
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...enter, delay: 0.1 + i * 0.08 }}
              >
                {d}
              </motion.span>
              <DragBack
                initial={{ clipPath: "inset(0% 100% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], delay: 0.5 }}
                className="absolute inset-0 z-10 bg-white mix-blend-difference"
              />
            </span>
          ) : (
            <DragBack
              key={i}
              aria-hidden
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...enter, delay: 0.1 + i * 0.08 }}
              whileDrag={{ zIndex: 20 }}
              className="relative inline-block"
            >
              {d}
            </DragBack>
          ),
        )}
      </h1>

      <div
        data-reveal
        className="mt-12 -mx-6 bg-foreground px-6 py-8 font-mono text-sm break-all text-background md:-mx-20 md:px-20 md:text-base"
      >
        <p>
          <span className="opacity-60">$</span> kubectl get page {path}
        </p>
        <p className="mt-2">
          Error from server (NotFound): pages &quot;{path}&quot; not found
        </p>
      </div>

      <p data-reveal className="mt-12 text-2xl leading-snug font-bold md:text-4xl">
        {c.lead}
      </p>
      <p data-reveal className="mt-3 text-base leading-relaxed">
        {c.sub}
      </p>

      <div data-reveal className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">← Home</Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/works">Works</Link>
        </Button>
      </div>
    </PageShell>
  );
}
