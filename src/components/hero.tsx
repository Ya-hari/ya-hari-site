"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { animate, motion, useMotionValue, useReducedMotion, type PanInfo } from "motion/react";
import { useLang } from "@/components/lang-provider";

const mask = "inline-block overflow-hidden align-bottom";

/** 帯を離したあと、投げた勢いを残したまま定位置へ戻るばね */
const settle = { type: "spring", stiffness: 140, damping: 13, mass: 1 } as const;

/**
 * 「HA」と、その上の帯。帯は白 + mix-blend-difference なので、重なったところの色が反転する
 * （明るい背景の上では黒、黒い文字の上では白）。帯はつかんで自由に動かせ、離すと定位置へ戻る。
 *
 * 帯は data-ha（GSAP が opacity / transform を当てる）の外に置く。中に入れると重ね合わせの
 * 範囲がそこに閉じてしまい、ほかの文字の上で反転しなくなる。
 */
function HaBlock() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // つかみ直すと、戻っている途中のアニメーションは Motion の drag が止める
  const onDragEnd = (_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) => {
    const opts = (velocity: number) => (reduce ? { duration: 0 } : { ...settle, velocity });
    animate(x, 0, opts(info.velocity.x));
    animate(y, 0, opts(info.velocity.y));
  };

  return (
    <span aria-hidden className="relative inline-block">
      <span data-ha className="inline-block">
        <span className="relative top-[0.085em] inline-block">H</span>
        <span className="relative -top-[0.075em] inline-block">A</span>
      </span>
      <motion.span
        data-box
        drag
        dragMomentum={false}
        onDragEnd={onDragEnd}
        style={{ x, y }}
        className="absolute inset-x-0 top-[0.14em] bottom-[0.14em] z-10 cursor-grab touch-none bg-white mix-blend-difference active:cursor-grabbing"
      />
    </span>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });
      tl.from("[data-meta]", { opacity: 0, y: -12, duration: 0.8, stagger: 0.1 }, 0.2)
        .from("[data-letter]", { yPercent: 110, duration: 1.1, stagger: 0.07 }, 0.1)
        .from("[data-ha]", { opacity: 0, y: 40, duration: 1, ease: "power3.out" }, 0.4)
        .fromTo(
          "[data-box]",
          { clipPath: "inset(0% 100% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.9, ease: "expo.inOut" },
          0.9,
        )
        .from("[data-sub]", { opacity: 0, y: 8, duration: 0.6, stagger: 0.1 }, 1.2);
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative px-6 pt-36 md:px-20 md:pt-40">
      <div className="mb-10 text-right md:mb-24 md:pr-[4.5rem]">
        <p data-meta className="text-[11px] tracking-wide">
          {t.location.label}
        </p>
        <p data-meta className="text-lg">
          {t.location.value}
        </p>
      </div>

      <h1
        aria-label="YAHARI"
        className="pt-8 text-[clamp(4.5rem,19.4vw,17rem)] leading-[0.9] font-normal tracking-[-0.02em] whitespace-nowrap select-none"
      >
        <span className={mask} aria-hidden>
          <span data-letter className="inline-block">Y</span>
        </span>
        <span className={mask} aria-hidden>
          <span data-letter className="inline-block">A</span>
        </span>
        <HaBlock />
        <span className={mask} aria-hidden>
          <span data-letter className="inline-block">R</span>
        </span>
        <span className={mask} aria-hidden>
          <span data-letter className="inline-block">I</span>
        </span>
      </h1>

      <div className="mt-8 space-y-2 md:mt-10">
        <p data-sub className="text-xs">PORTFOLIO - 2026</p>
        <p data-sub className="text-xs">{t.heroSub}</p>
      </div>
    </section>
  );
}
