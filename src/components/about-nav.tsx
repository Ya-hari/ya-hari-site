"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/components/lang-provider";
import { cn } from "@/lib/utils";

const items = [
  { href: "/about", ja: "ホーム", en: "Home" },
  { href: "/about/music", ja: "音楽", en: "Music" },
] as const;

/** About の子ページ用ナビ。デスクトップは縦並び、モバイルは横並び */
export function AboutNav() {
  const pathname = usePathname();
  const { lang } = useLang();

  return (
    <nav
      aria-label="About"
      className="flex overflow-x-auto border-y border-foreground md:sticky md:top-28 md:w-52 md:shrink-0 md:flex-col md:self-start"
    >
      {items.map(({ href, ja, en }, i) => {
        const active = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-baseline gap-3 px-4 py-3 whitespace-nowrap transition-colors md:border-b md:border-foreground md:last:border-b-0",
              active ? "bg-foreground text-background" : "hover:bg-foreground/5",
            )}
          >
            <span className="font-mono text-[11px]">{String(i + 1).padStart(2, "0")}</span>
            <span className="text-base font-bold">{lang === "ja" ? ja : en}</span>
          </Link>
        );
      })}
    </nav>
  );
}
