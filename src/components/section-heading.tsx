import { cn } from "@/lib/utils";

/**
 * セクション見出し。裏に特大の番号を敷く（奇数=塗り / 偶数=袋文字）。
 * mix-blend-difference で、黒い要素と重なった部分だけ反転する。
 */
export function SectionHeading({ title, index }: { title: string; index: string }) {
  const outlined = Number(index) % 2 === 0;

  return (
    <div className="relative">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-[0.28em] right-0 z-20 text-[clamp(7rem,20vw,18rem)] leading-[0.8] font-extrabold tracking-[-0.05em] mix-blend-difference select-none",
          outlined
            ? "text-transparent opacity-30 [-webkit-text-stroke:1px_#fff]"
            : "text-white opacity-[0.07]",
        )}
      >
        {index}
      </span>
      <h2
        data-reveal
        className="relative z-10 flex items-end gap-1 text-[clamp(2.5rem,5.4vw,4.5rem)] leading-none font-extrabold tracking-tight"
      >
        {title}
        <span className="mb-1 text-xs font-normal tracking-normal">/ {index}</span>
      </h2>
    </div>
  );
}
