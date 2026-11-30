// Last.fm API（サーバー側のみ）。LASTFM_API_KEY と LASTFM_USER が必要。
const ENDPOINT = "https://ws.audioscrobbler.com/2.0/";

export type RecentTrack = {
  name: string;
  artist: string;
  url: string;
  image?: string;
  nowPlaying: boolean;
  playedAt?: number; // unix 秒
};
export type TopArtist = { name: string; url: string; playcount: number };
export type MusicData = {
  user: string;
  profileUrl: string;
  totalScrobbles?: number;
  recent: RecentTrack[];
  topArtists: TopArtist[];
};

type Raw = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

async function call(method: string, params: Record<string, string>): Promise<Raw> {
  const url = new URL(ENDPOINT);
  const q = { method, api_key: process.env.LASTFM_API_KEY!, format: "json", ...params };
  for (const [k, v] of Object.entries(q)) url.searchParams.set(k, v);
  const res = await fetch(url, { next: { revalidate: 120 }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Last.fm ${method}: ${res.status}`);
  const json = await res.json();
  if (json.error) throw new Error(`Last.fm ${method}: ${json.message}`);
  return json;
}

/** 設定がない・取得に失敗したときは null */
export async function getMusic(): Promise<MusicData | null> {
  const user = process.env.LASTFM_USER;
  if (!process.env.LASTFM_API_KEY || !user) return null;

  try {
    const [recent, top, info] = await Promise.all([
      call("user.getrecenttracks", { user, limit: "12" }),
      call("user.gettopartists", { user, period: "1month", limit: "8" }),
      call("user.getinfo", { user }),
    ]);

    const tracks: RecentTrack[] = (recent.recenttracks?.track ?? []).map((t: Raw) => {
      const img = (t.image ?? []).find((i: Raw) => i.size === "large")?.["#text"] as string | undefined;
      return {
        name: t.name,
        artist: t.artist?.["#text"] ?? "",
        url: t.url,
        // Last.fm の「画像なし」プレースホルダーは使わない
        image: img && !img.includes("2a96cbd8b46e442fc41c2b86b821562f") ? img : undefined,
        nowPlaying: t["@attr"]?.nowplaying === "true",
        playedAt: t.date?.uts ? Number(t.date.uts) : undefined,
      };
    });

    return {
      user,
      profileUrl: `https://www.last.fm/user/${encodeURIComponent(user)}`,
      totalScrobbles: info.user?.playcount ? Number(info.user.playcount) : undefined,
      recent: tracks,
      topArtists: (top.topartists?.artist ?? []).map((a: Raw) => ({
        name: a.name,
        url: a.url,
        playcount: Number(a.playcount),
      })),
    };
  } catch {
    return null;
  }
}
