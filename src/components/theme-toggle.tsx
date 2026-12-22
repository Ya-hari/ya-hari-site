"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLang } from "@/components/lang-provider";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";

const isDark = () => document.documentElement.classList.contains("dark");

/** html の class の変化を購読する */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
  return () => observer.disconnect();
}

export function ThemeToggle() {
  const { lang } = useLang();
  const reduce = useReducedMotion();
  const button = useRef<HTMLButtonElement>(null);
  // サーバーではテーマが分からないので、ハイドレーションまではライトとして描く
  const dark = useSyncExternalStore(subscribe, isDark, () => false);

  // 自分で選んでいない間は、OS の設定の変化にもついていく
  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(STORAGE_KEY)) return;
      } catch {}
      document.documentElement.classList.toggle("dark", e.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = !isDark();
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {}
    const apply = () => document.documentElement.classList.toggle("dark", next);

    // ボタンを中心に、新しいテーマが円で広がる（View Transitions が使えないブラウザでは即切り替え）
    if (reduce || !document.startViewTransition || !button.current) return apply();
    const r = button.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const transition = document.startViewTransition(apply);
    transition.ready
      .then(() =>
        document.documentElement.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 650, easing: "cubic-bezier(0.76, 0, 0.24, 1)", pseudoElement: "::view-transition-new(root)" },
        ),
      )
      .catch(() => {});
  };

  const label = dark
    ? lang === "ja" ? "ライトモードにする" : "Switch to light mode"
    : lang === "ja" ? "ダークモードにする" : "Switch to dark mode";

  return (
    <button
      ref={button}
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="relative flex size-8 items-center justify-center overflow-hidden opacity-80 transition-opacity hover:opacity-100"
    >
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span
          key={dark ? "moon" : "sun"}
          initial={{ y: 18, rotate: -90, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -18, rotate: 90, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="flex"
        >
          {dark ? <Moon className="size-4" aria-hidden /> : <Sun className="size-4" aria-hidden />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
