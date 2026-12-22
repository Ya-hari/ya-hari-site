"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const LETTERS = "YAHARI.".split("");

/** フッターの画面幅いっぱいの「YAHARI.」。画面に入ったら1文字ずつ下からせり上がる */
export function FooterWordmark() {
  const ref = useRef<HTMLParagraphElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  return (
    <p
      ref={ref}
      aria-hidden
      // 文字の大きさは、入れ物（footer の @container）の幅が基準。「YAHARI.」は約 4em 幅なので 24.4cqw でほぼぴったり
      className="flex text-[24.4cqw] leading-[0.8] font-extrabold tracking-[-0.05em] whitespace-nowrap select-none"
    >
      {LETTERS.map((l, i) => (
        // 下の余白は、文字の下端がマスクで切れないようにするため
        // shrink-0: はみ出しそうなときに flex が箱を縮めて、文字の端が切れるのを防ぐ
        <span key={i} className="inline-block shrink-0 overflow-hidden pb-[0.06em]">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            animate={{ y: inView ? "0%" : "110%" }}
            transition={reduce ? { duration: 0 } : { duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </p>
  );
}
