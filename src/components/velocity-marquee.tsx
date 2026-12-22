"use client";

import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { cn } from "@/lib/utils";

const TEXT = "YAHARI — DEVELOPER — KUBERNETES — TOKYO — ";

/** v を [min, max) の範囲に巻き戻す */
const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

function Row({
  baseVelocity,
  factor,
  skewX,
  running,
  outlined = false,
}: {
  /** 1秒に進む量（帯の幅に対する %） */
  baseVelocity: number;
  factor: MotionValue<number>;
  skewX: MotionValue<number> | number;
  running: boolean;
  outlined?: boolean;
}) {
  const baseX = useMotionValue(0);
  // 2回繰り返した文字列のうち1回分（50%）で一周。1回分でも画面幅より十分長い
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (!running) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const f = factor.get();
    if (f < 0) direction.current = -1;
    else if (f > 0) direction.current = 1;
    moveBy += direction.current * moveBy * f;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden">
      <motion.div
        className={cn(
          // will-change で専用レイヤーにし、動かすたびに巨大な文字を描き直さないようにする
          // w-max: translateX の % は要素自身の幅が基準。幅を文字列ぶんにしないと、
          // -50% が「1回分」にならず、途中で先頭に飛んで見える
          "flex w-max text-[clamp(4rem,12vw,10rem)] leading-[1] font-extrabold tracking-[-0.04em] whitespace-nowrap will-change-transform",
          // 可変フォントは字形の輪郭が重なっていて、ただの袋文字だと内側に線が出る。
          // 中を背景色で塗り、線を先に描く（paint-order）ことで外側の線だけ見せる
          outlined &&
            "text-background [-webkit-text-stroke:3px_var(--foreground)] [paint-order:stroke_fill]",
        )}
        style={{ x, skewX }}
      >
        {[0, 1].map((i) => (
          <span key={i} className="block pr-[0.3em]">
            {TEXT}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/** ホーム用の文字の帯。スクロールの速さで加速・反転し、少し傾く。画面外では止める */
export function VelocityMarquee() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { margin: "200px 0px" });
  // スクロールの速さは2段で共有する
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  // スクロールの速さ → 加速の倍率（符号は向き）
  const factor = useTransform(velocity, [0, 1000], [0, 5], { clamp: false });
  const skewX = useTransform(velocity, [-2500, 2500], [10, -10]);
  const running = inView && !reduce;

  return (
    <section
      ref={ref}
      aria-hidden
      className="mt-24 border-y border-foreground py-4 select-none md:mt-32 md:py-6"
    >
      <Row baseVelocity={-1} factor={factor} skewX={reduce ? 0 : skewX} running={running} />
      <Row baseVelocity={1} factor={factor} skewX={reduce ? 0 : skewX} running={running} outlined />
    </section>
  );
}
