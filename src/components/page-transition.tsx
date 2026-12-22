"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAnimate, useReducedMotion } from "motion/react";

const ease = [0.76, 0, 0.24, 1] as const;
const HIDDEN = "inset(100% 0% 0% 0%)";
const SHOWN = "inset(0% 0% 0% 0%)";
const GONE = "inset(0% 0% 100% 0%)";

/** パス → 幕に出す名前（/ は YAHARI.、/mutual-links は MUTUAL LINKS） */
function labelFor(pathname: string) {
  const seg = pathname.split("/").filter(Boolean)[0];
  return seg ? decodeURIComponent(seg).replace(/-/g, " ").toUpperCase() : "YAHARI.";
}

/**
 * ページ遷移の幕。内部リンクのクリックを横取りし、黒い幕で覆ってから遷移、
 * 新しいページが出たら幕を上へ抜く。Link を書き換えずに済むよう、document の
 * capture で preventDefault する（Link は defaultPrevented を見て自分の遷移をやめる）。
 * 初回読み込みと戻る・進むでは何もしない。
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [label, setLabel] = useState("");
  const phase = useRef<"idle" | "covering" | "covered" | "revealing">("idle");
  const target = useRef<string | null>(null);
  const fallback = useRef<ReturnType<typeof setTimeout>>(undefined);

  const reveal = useCallback(async () => {
    if (phase.current !== "covered") return;
    phase.current = "revealing";
    clearTimeout(fallback.current);
    const el = scope.current;
    await animate(el, { clipPath: [SHOWN, GONE] }, { duration: 0.7, ease, delay: 0.1 });
    await animate(el, { clipPath: HIDDEN }, { duration: 0 });
    target.current = null;
    phase.current = "idle";
  }, [animate, scope]);

  const cover = useCallback(
    async (url: URL) => {
      phase.current = "covering";
      target.current = url.pathname;
      setLabel(labelFor(url.pathname));
      const el = scope.current;
      await Promise.all([
        animate(el, { clipPath: [HIDDEN, SHOWN] }, { duration: 0.55, ease }),
        animate("[data-label]", { y: ["110%", "0%"] }, { duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }),
      ]);
      phase.current = "covered";
      router.push(url.pathname + url.search + url.hash);
      // 遷移に失敗したときでも、幕を出しっぱなしにしない（読み込みが遅いだけなら待つ）
      fallback.current = setTimeout(reveal, 10000);
    },
    [animate, scope, router, reveal],
  );

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      e.preventDefault();
      if (phase.current === "idle") void cover(url);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce, cover]);

  // 新しいページに切り替わったら幕を開ける
  useEffect(() => {
    if (pathname === target.current) void reveal();
  }, [pathname, reveal]);

  useEffect(() => () => clearTimeout(fallback.current), []);

  return (
    <div
      ref={scope}
      aria-hidden
      // clip-path で切り取られた部分はクリックを受けないので、閉じているときは下のページを邪魔しない
      className="fixed inset-0 z-[100] flex items-end bg-foreground px-6 pb-12 text-background md:px-20 md:pb-20"
      style={{ clipPath: HIDDEN }}
    >
      <span className="block overflow-hidden">
        <span
          data-label
          className="block text-[clamp(3rem,12vw,10rem)] leading-[0.9] font-extrabold tracking-[-0.04em]"
        >
          {label}
        </span>
      </span>
    </div>
  );
}
