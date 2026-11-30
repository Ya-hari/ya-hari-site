"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useLang } from "@/components/lang-provider";

const mask = "inline-block overflow-hidden align-bottom";

/**
 * 「HA」: 黒文字のレイヤーの上に、黒背景+白文字のレイヤーを矩形でクリップして重ねる。
 * 枠の内側は白抜き、枠からはみ出した部分（Hの下・Aの上）は黒のまま見える。
 */
function HaBlock() {
  const letters = (
    <>
      <span className="relative top-[0.085em] inline-block">H</span>
      <span className="relative -top-[0.075em] inline-block">A</span>
    </>
  );

  return (
    <span data-ha aria-hidden className="relative inline-block">
      <span>{letters}</span>
      <span
        data-box
        className="absolute inset-0 bg-foreground text-background"
        style={{ clipPath: "inset(0.14em 0% 0.14em 0%)" }}
      >
        {letters}
      </span>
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
          { clipPath: "inset(0.14em 100% 0.14em 0%)" },
          { clipPath: "inset(0.14em 0% 0.14em 0%)", duration: 0.9, ease: "expo.inOut" },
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
