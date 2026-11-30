import { ArrowUpRight } from "lucide-react";
import type { Contributions } from "@/lib/github-contrib";

const levelClass = [
  "bg-foreground/[0.07]",
  "bg-foreground/25",
  "bg-foreground/50",
  "bg-foreground/75",
  "bg-foreground",
] as const;

/** 草。日曜始まり・縦7行の週グリッド（モノクロの濃淡） */
export function GithubGraph({ data }: { data: Contributions | null }) {
  if (!data) return null;

  // 日曜始まりに揃えるため、先頭の週の欠けた曜日ぶん空セルを入れる
  const lead = new Date(`${data.days[0].date}T00:00:00Z`).getUTCDay();

  return (
    <section data-reveal className="mt-16">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-mono text-xs tracking-wide">
          GITHUB CONTRIBUTIONS
          {data.total !== undefined && <span className="ml-3">{data.total.toLocaleString()} / YEAR</span>}
        </h2>
        <a
          href={data.profileUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1 font-mono text-xs underline-offset-4 hover:underline"
        >
          @Ya-hari <ArrowUpRight className="size-3.5" aria-hidden />
        </a>
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <div
          role="img"
          aria-label={`GitHub contributions${data.total !== undefined ? `: ${data.total} in the last year` : ""}`}
          className="grid min-w-[44rem] grid-flow-col grid-rows-7 gap-[3px]"
        >
          {Array.from({ length: lead }, (_, i) => (
            <span key={`pad-${i}`} aria-hidden />
          ))}
          {data.days.map((d) => (
            <span
              key={d.date}
              title={`${d.date}: ${d.count}`}
              className={`aspect-square rounded-[2px] ${levelClass[d.level]}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center justify-end gap-1.5 font-mono text-[10px]">
        Less
        {levelClass.map((c) => (
          <span key={c} aria-hidden className={`size-2.5 rounded-[2px] ${c}`} />
        ))}
        More
      </div>
    </section>
  );
}
