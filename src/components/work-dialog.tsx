"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, X } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { isOptimizable } from "@/lib/image-hosts";

export type WorkItem = { name: string; body: string; href?: string };

const ease = [0.16, 1, 0.3, 1] as const;

/** カードと詳細で共有する、画像の箱の layoutId */
export const workImageLayoutId = (name: string) => `work-image-${name}`;

/** GitHub の OGP 画像。GitHub のホストなら最適化し、それ以外はそのまま出す */
export function WorkImage({ src, alt, sizes, className }: { src: string; alt: string; sizes: string; className?: string }) {
  return <Image src={src} alt={alt} fill sizes={sizes} unoptimized={!isOptimizable(src)} className={className ?? "object-cover"} />;
}

/**
 * 作品の詳細。layout を渡すと、カードの画像からそのまま広がる（Motion の layoutId）。
 * 背景・Esc・× で閉じる。開いている間はスクロールを止め、閉じたら元のボタンにフォーカスを戻す。
 */
export function WorkDialog({
  work,
  index,
  image,
  layout = false,
  onClose,
}: {
  work: WorkItem;
  index: number;
  image?: string;
  layout?: boolean;
  onClose: () => void;
}) {
  const { lang } = useLang();
  const closeButton = useRef<HTMLButtonElement>(null);
  const titleId = `work-dialog-${index}`;

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    closeButton.current?.focus({ preventScroll: true });
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      opener?.focus({ preventScroll: true });
    };
  }, [onClose]);

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-0 z-[90] bg-foreground/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
      />
      <div className="pointer-events-none fixed inset-0 z-[91] flex items-center justify-center p-4 md:p-10">
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          data-lenis-prevent
          className="pointer-events-auto relative max-h-full w-full max-w-4xl overflow-y-auto border border-foreground bg-background"
          initial={layout ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          exit={layout ? { opacity: 0, transition: { duration: 0.2, delay: 0.25 } } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.5, ease }}
        >
          <motion.div
            layoutId={layout ? workImageLayoutId(work.name) : undefined}
            transition={{ duration: 0.6, ease }}
            // 詳細では画像を切らずに見せる（GitHub の OGP 画像は 2:1）。
            // カードは 454:288 なので、変形の途中で画像が歪まないよう、中身も layout で補正する
            className="relative aspect-[2/1] w-full overflow-hidden bg-muted"
          >
            {image && (
              <motion.div layout transition={{ duration: 0.6, ease }} className="absolute inset-0">
                <WorkImage src={image} alt={`${work.name} OGP`} sizes="(min-width: 960px) 896px, 100vw" />
              </motion.div>
            )}
          </motion.div>

          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label={lang === "ja" ? "閉じる" : "Close"}
            className="absolute top-3 right-3 flex size-10 items-center justify-center border border-foreground bg-background transition-colors hover:bg-foreground hover:text-background"
          >
            <X className="size-5" aria-hidden />
          </button>

          <motion.div
            className="p-6 md:p-10"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease, delay: 0.2 } }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
          >
            <p className="font-mono text-xs tracking-wide">WORK / {String(index + 1).padStart(2, "0")}</p>
            <h2 id={titleId} className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-extrabold tracking-tight">
              {work.name}
            </h2>
            <p className="mt-4 text-lg leading-relaxed">{work.body}</p>
            {work.href && (
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button asChild>
                  <a href={work.href} target="_blank" rel="noreferrer">
                    {lang === "ja" ? "GitHub で見る" : "View on GitHub"}
                    <ArrowUpRight aria-hidden />
                  </a>
                </Button>
                <span className="font-mono text-xs break-all opacity-70">{work.href.replace("https://", "")}</span>
              </div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </>
  );
}
