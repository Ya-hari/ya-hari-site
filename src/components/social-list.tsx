import { ArrowUpRight } from "lucide-react";
import { socialLinks } from "@/lib/social";

/** 行全体がリンクの一覧。ホバーで黒反転 */
export function SocialList() {
  return (
    <ul className="border-t border-foreground">
      {socialLinks.map((s) => {
        const external = s.url.startsWith("http");
        return (
          <li key={s.url} data-reveal className="border-b border-foreground">
            <a
              href={s.url}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="flex items-center justify-between gap-4 px-2 py-5 transition-colors hover:bg-foreground hover:text-background md:px-4"
            >
              <span className="text-[clamp(2rem,6vw,4.5rem)] leading-none font-bold tracking-tight">
                {s.label}
              </span>
              <span className="flex items-center gap-3 font-mono text-xs md:text-sm">
                {s.handle}
                <ArrowUpRight className="size-5 md:size-7" aria-hidden />
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
