"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { WorkDialog, WorkImage, workImageLayoutId } from "@/components/work-dialog";

const spring = { stiffness: 220, damping: 22, mass: 0.6 };

/**
 * マウスの位置に合わせて画像ブロックを立体的に傾け、中の画像を逆向きに少しずらす。
 * タッチでは動かさない。カードの <article data-reveal> は GSAP が transform を使うので触らない。
 */
function TiltImage({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  // カーソル位置（0〜1、中央が 0.5）
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [8, -8]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-8, 8]), spring);
  const imageX = useSpring(useTransform(px, [0, 1], [12, -12]), spring);
  const imageY = useSpring(useTransform(py, [0, 1], [12, -12]), spring);
  const glareX = useTransform(px, (v) => `${v * 100}%`);
  const glareY = useTransform(py, (v) => `${v * 100}%`);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.28), transparent 60%)`;
  const glareOpacity = useSpring(0, spring);

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    glareOpacity.set(1);
  };
  const onPointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    glareOpacity.set(0);
  };

  return (
    <div style={{ perspective: 900 }} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <motion.div
        style={{ rotateX, rotateY }}
        className="relative aspect-[454/288] w-full overflow-hidden bg-muted"
      >
        <motion.div style={{ x: imageX, y: imageY }} className="absolute -inset-[5%]">
          {children}
        </motion.div>
        <motion.div
          aria-hidden
          style={{ background: glare, opacity: glareOpacity }}
          className="pointer-events-none absolute inset-0"
        />
      </motion.div>
    </div>
  );
}

/**
 * images: リポジトリ URL → OGP 画像 URL。
 * カードを押すと、画像がそのまま広がって詳細が開く。GitHub へのリンクはカードの下にも残す
 * （ボタンだけにすると、HTML からリポジトリへのリンクが消えるため）。
 */
export function Works({ images = {} }: { images?: Record<string, string> }) {
  const { t, lang } = useLang();
  const [selected, setSelected] = useState<number | null>(null);
  const close = useCallback(() => setSelected(null), []);
  const work = selected === null ? undefined : t.works[selected];

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <div className="relative">
        <SectionHeading title="SELECTED WORKS" index="03" />
        <Button data-reveal className="absolute right-0 bottom-0 z-30" asChild>
          <Link href="/works">{t.worksAll}</Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-x-8 gap-y-14 md:mr-[8.5rem] md:ml-[3.5rem] md:grid-cols-2">
        {t.works.map((w, i) => {
          const image = w.href ? images[w.href] : undefined;
          return (
            <article key={w.name} data-reveal>
              <button
                type="button"
                onClick={() => setSelected(i)}
                aria-haspopup="dialog"
                aria-label={lang === "ja" ? `${w.name} の詳細を開く` : `Open details of ${w.name}`}
                className="group block w-full cursor-pointer text-left"
              >
                <motion.div layoutId={workImageLayoutId(w.name)} transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}>
                  <TiltImage>
                    {image && (
                      <WorkImage
                        src={image}
                        alt={`${w.name} OGP`}
                        sizes="(min-width: 768px) 45vw, 100vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    )}
                  </TiltImage>
                </motion.div>
                <h3 className="mt-3 text-3xl leading-tight font-bold underline-offset-4 group-hover:underline">
                  {w.name}
                </h3>
                <p className="mt-1 text-xs">{w.body}</p>
              </button>
              {w.href && (
                <a
                  href={w.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] opacity-70 underline-offset-4 hover:underline hover:opacity-100"
                >
                  {w.href.replace("https://", "")}
                  <ArrowUpRight className="size-3" aria-hidden />
                </a>
              )}
            </article>
          );
        })}
      </div>

      <AnimatePresence>
        {work && selected !== null && (
          <WorkDialog
            key={work.name}
            work={work}
            index={selected}
            image={work.href ? images[work.href] : undefined}
            layout
            onClose={close}
          />
        )}
      </AnimatePresence>
    </Reveal>
  );
}
