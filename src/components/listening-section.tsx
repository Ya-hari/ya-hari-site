import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { getMusic } from "@/lib/lastfm";

/** ホーム用: Last.fm の最近の再生 + 今月のトップアーティスト。取得できなければ何も出さない */
export async function ListeningSection() {
  const data = await getMusic();
  if (!data) return null;

  const recent = data.recent.slice(0, 5);
  const artists = data.topArtists.slice(0, 5);

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <div className="relative">
        <SectionHeading title="LISTENING" index="04" />
        <Button data-reveal className="absolute right-0 bottom-0 z-30" asChild>
          <Link href="/about/music">More</Link>
        </Button>
      </div>

      <div className="mt-10 grid gap-12 md:mr-[8.5rem] md:ml-[3.5rem] lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h3 data-reveal className="font-mono text-xs tracking-wide">
            RECENT TRACKS
          </h3>
          <ul className="mt-3 border-t border-foreground">
            {recent.map((t, i) => (
              <li key={`${t.url}-${i}`} data-reveal className="border-b border-foreground">
                <a
                  href={t.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-4 px-2 py-3 transition-colors hover:bg-foreground hover:text-background"
                >
                  {t.image ? (
                    <Image src={t.image} alt="" width={56} height={56} unoptimized className="size-14 shrink-0 object-cover" />
                  ) : (
                    <span className="size-14 shrink-0 bg-muted" aria-hidden />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-lg font-bold">{t.name}</span>
                    <span className="block truncate text-xs">{t.artist}</span>
                  </span>
                  {t.nowPlaying && (
                    <span className="flex shrink-0 items-center gap-1.5 font-mono text-[10px] tracking-wide">
                      <span className="size-1.5 animate-pulse rounded-full bg-current" aria-hidden />
                      NOW
                    </span>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {artists.length > 0 && (
          <div>
            <h3 data-reveal className="font-mono text-xs tracking-wide">
              TOP ARTISTS / 30 DAYS
            </h3>
            <ol className="mt-3 border-t border-foreground">
              {artists.map((a, i) => (
                <li key={a.url} data-reveal className="border-b border-foreground">
                  <a
                    href={a.url}
                    target="_blank"
                    rel="noreferrer"
                    className="grid grid-cols-[2rem_1fr_auto] items-baseline gap-3 px-2 py-3 transition-colors hover:bg-foreground hover:text-background"
                  >
                    <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
                    <span className="truncate text-xl font-bold">{a.name}</span>
                    <span className="font-mono text-[11px]">×{a.playcount.toLocaleString()}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </Reveal>
  );
}
