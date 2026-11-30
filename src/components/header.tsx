"use client";

import Link from "next/link";
import { useLang } from "@/components/lang-provider";
import { cn } from "@/lib/utils";

export function Header() {
  const { t, lang, setLang } = useLang();
  const links = [
    { href: "/about", label: t.nav.about },
    { href: "/works", label: t.nav.works },
    { href: "/kubernetes", label: "K8s" },
    { href: "/mutual-links", label: "Mutual" },
    { href: "/links", label: "Links" },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-6 md:px-20">
      <Link href="/" className="font-mono text-3xl tracking-wider">
        Yahari.
      </Link>
      <nav className="flex items-center gap-5 font-mono text-sm md:gap-8">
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
      </nav>
    </header>
  );
}
