"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageBody } from "@/components/page-body";
import { SectionHeading } from "@/components/section-heading";
import { useLang } from "@/components/lang-provider";
import type { MusicData } from "@/lib/lastfm";

const copy = {
  ja: {
    intro: "Last.fm で記録している、最近聴いている音楽。",
    now: "NOW PLAYING",
    recent: "RECENT TRACKS",
    top: "TOP ARTISTS / 30 DAYS",
    plays: "回",
    scrobbles: "SCROBBLES",
    empty: "音楽データを取得できませんでした。",
    open: "Last.fm で見る",
  },
  en: {
    intro: "What I've been listening to lately, tracked on Last.fm.",
    now: "NOW PLAYING",
    recent: "RECENT TRACKS",
    top: "TOP ARTISTS / 30 DAYS",
    plays: "plays",
    scrobbles: "SCROBBLES",
    empty: "Couldn't load music data.",
    open: "Open on Last.fm",
  },
} as const;

export function MusicView({ data }: { data: MusicData | null }) {
  const { lang } = useLang();
  const c = copy[lang];
  const playing = data?.recent.find((t) => t.nowPlaying);
  const history = data?.recent.filter((t) => !t.nowPlaying) ?? [];

  return (
    <PageBody>
      <SectionHeading title="MUSIC" index="01" />
      <p data-reveal className="mt-4 text-lg">
        {c.intro}
      </p>

      {!data ? (
        <p data-reveal className="mt-12 border border-foreground p-6 font-mono text-sm">
          {c.empty}
        </p>
      ) : (
        <>
          <div data-reveal className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-xs">
            {data.totalScrobbles !== undefined && (
              <span>
                {c.scrobbles} {data.totalScrobbles.toLocaleString()}
              </span>
            )}
            <a
              href={data.profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
            >
              {c.open} <ArrowUpRight className="size-3.5" aria-hidden />
            </a>
          </div>

          {playing && (
            <a
              data-reveal
              href={playing.url}
              target="_blank"
              rel="noreferrer"
              className="mt-8 block bg-foreground p-6 text-background"
            >
              <p className="flex items-center gap-2 font-mono text-xs tracking-wide">
                <span className="size-2 animate-pulse rounded-full bg-background" aria-hidden />
                {c.now}
              </p>
              <p className="mt-3 text-[clamp(1.75rem,4vw,3.5rem)] leading-tight font-bold">{playing.name}</p>
              <p className="mt-1 text-lg">{playing.artist}</p>
            </a>
          )}

          <h2 data-reveal className="mt-14 font-mono text-xs tracking-wide">
            {c.recent}
          </h2>
          <ul className="mt-4 border-t border-foreground">
            {history.map((t, i) => (
              <li key={`${t.url}-${i}`} data-reveal className="border-b border-foreground">
                <a
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 px-2 py-3 transition-colors hover:bg-foreground hover:text-background"
                >
                  {t.image ? (
                    <Image src={t.image} alt="" width={48} height={48} unoptimized className="size-12 shrink-0 object-cover" />
                  ) : (
                    <span className="size-12 shrink-0 bg-muted" aria-hidden />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg font-bold">{t.name}</span>
                    <span className="block truncate text-xs">{t.artist}</span>
                  </span>
                  {t.playedAt && (
                    <time className="hidden font-mono text-[11px] sm:block" dateTime={new Date(t.playedAt * 1000).toISOString()}>
                      {new Date(t.playedAt * 1000).toLocaleString(lang === "ja" ? "ja-JP" : "en-US", {
                        month: "numeric",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </time>
                  )}
                </a>
              </li>
            ))}
          </ul>

          {data.topArtists.length > 0 && (
            <>
              <h2 data-reveal className="mt-14 font-mono text-xs tracking-wide">
                {c.top}
              </h2>
              <ol className="mt-4 border-t border-foreground">
                {data.topArtists.map((a, i) => (
                  <li key={a.url} data-reveal className="border-b border-foreground">
                    <a
                      href={a.url}
                      target="_blank"
                      rel="noreferrer"
                      className="grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 px-2 py-4 transition-colors hover:bg-foreground hover:text-background"
                    >
                      <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                      <span className="truncate text-2xl font-bold md:text-4xl">{a.name}</span>
                      <span className="font-mono text-xs">
                        {a.playcount.toLocaleString()} {c.plays}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
            </>
          )}
        </>
      )}
    </PageBody>
  );
}
