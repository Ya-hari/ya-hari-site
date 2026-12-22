"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, MotionConfig, motion, type Variants } from "motion/react";
import { useLang } from "@/components/lang-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

/** サイト共通の減速カーブ（Lenis の expo-out に合わせる） */
const ease = [0.16, 1, 0.3, 1] as const;

const panel: Variants = {
  closed: {
    clipPath: "inset(0% 0% 100% 0%)",
    transition: { duration: 0.5, ease, when: "afterChildren", staggerChildren: 0.03, staggerDirection: -1 },
  },
  open: {
    clipPath: "inset(0% 0% 0% 0%)",
    transition: { duration: 0.6, ease, when: "beforeChildren", staggerChildren: 0.06 },
  },
};

const item: Variants = {
  closed: { y: "110%", transition: { duration: 0.25, ease } },
  open: { y: "0%", transition: { duration: 0.6, ease } },
};

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/about", label: t.nav.about },
    { href: "/works", label: t.nav.works },
    { href: "/kubernetes", label: "K8s" },
    { href: "/mutual-links", label: "Mutual" },
    { href: "/links", label: "Links" },
    { href: "/contact", label: t.nav.contact },
  ];

  // 開いている間はスクロールを止め、Esc と画面幅の拡大で閉じる
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = window.matchMedia("(min-width: 640px)");
    const onWide = (e: MediaQueryListEvent) => e.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      html.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <header
        className={cn(
          "absolute inset-x-0 top-0 z-50 flex items-center justify-between px-6 py-6 transition-colors duration-300 md:px-20",
          open && "text-background",
        )}
      >
        <Link href="/" onClick={() => setOpen(false)} className="relative z-10 font-mono text-3xl tracking-wider">
          Yahari.
        </Link>
        <nav className="relative z-10 flex items-center gap-5 font-mono text-sm md:gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="hidden underline-offset-4 hover:underline sm:inline"
            >
              {l.label}
            </Link>
          ))}
          <div className="flex items-center gap-1">
            {(["ja", "en"] as const).map((l, i) => (
              <span key={l} className="flex items-center gap-1">
                {i > 0 && <span aria-hidden>/</span>}
                <button
                  onClick={() => setLang(l)}
                  aria-pressed={lang === l}
                  className={cn(
                    "uppercase transition-opacity",
                    lang === l ? "font-bold" : "opacity-60 hover:opacity-100",
                  )}
                >
                  {l === "ja" ? "JP" : "EN"}
                </button>
              </span>
            ))}
          </div>
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? (lang === "ja" ? "メニューを閉じる" : "Close menu") : lang === "ja" ? "メニューを開く" : "Open menu"}
            className="relative -mr-2 flex size-10 items-center justify-center sm:hidden"
          >
            <motion.span
              className="absolute h-0.5 w-6 bg-current"
              initial={false}
              animate={open ? { y: 0, rotate: 45 } : { y: -4, rotate: 0 }}
              transition={{ duration: 0.4, ease }}
            />
            <motion.span
              className="absolute h-0.5 w-6 bg-current"
              initial={false}
              animate={open ? { y: 0, rotate: -45 } : { y: 4, rotate: 0 }}
              transition={{ duration: 0.4, ease }}
            />
          </button>
        </nav>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              data-lenis-prevent
              variants={panel}
              initial="closed"
              animate="open"
              exit="closed"
              className="fixed inset-0 z-0 flex flex-col justify-end overflow-y-auto bg-foreground px-6 pt-28 pb-12 text-background sm:hidden"
            >
              <ul className="flex flex-col gap-2">
                {links.map((l, i) => (
                  <li key={l.href} className="overflow-hidden">
                    <motion.div variants={item}>
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="flex items-baseline gap-4 py-1 text-5xl leading-none font-extrabold tracking-tight"
                      >
                        <span className="font-mono text-xs font-normal tracking-normal opacity-60">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        {l.label}
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </MotionConfig>
  );
}
