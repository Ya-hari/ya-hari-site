export type MutualLink = {
  name: string;
  url: string;
  /** public/ 配下のパス、または外部画像の URL（next.config.ts が自動で許可）。なければ文字のみ表示 */
  image?: string;
};

export const mutualLinks: MutualLink[] = [
  { name: "ayane0857", url: "https://ayane0857.net/ja" },
  { name: "Yuito-IT", url: "https://www.yuito-it.jp/ja/home/", image: "/yuitopia.gif" },
  { name: "Shihiro", url: "https://shihiro.com/about", image: "/shihiro-banner.png" },
  { name: "ActiveTK", url: "https://profile.activetk.jp/" },
  { name: "まろん", url: "https://montblank.fun/", image: "https://montblank.fun/banners/normal.png" },
  { name: "y.y", url: "https://y-dev.pages.dev/" },
  { name: "axen", url: "https://www.axen.jp/" } ,
  { name: "IRUMI", url: "https://irumi.irumination.com", image: "https://irumi.irumination.com/banner.png" },
  { name: "Hacha", url: "https://hacha.dev", image: "https://hacha.dev/banner.png" },
  { name: "雨音 とき", url: "https://amanetoki.com/" },
  { name: "Tettu0530", url: "https://tettu.dev/ja" },
  { name: "ぬこぬこ", url: "https://nukonuko-profile.pages.dev/" },
  { name: "うまいだんご", url: "https://umaii.f5.si/", image: "https://umaii.f5.si/img/banner.png" },
  { name: "しりとる", url: "https://shiritoru.com/", },
  { name: "丼猫", url: "https://donneko.net/", image: "https://donneko.net/banner.png" },
];

export type SiteMeta = { title?: string; description?: string; image?: string };

const decode = (s: string) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .trim();

function pickMeta(html: string, keys: string[]): string | undefined {
  for (const tag of html.match(/<meta\s[^>]*>/gi) ?? []) {
    const key = /(?:name|property)\s*=\s*["']([^"']+)["']/i.exec(tag)?.[1]?.toLowerCase();
    if (!key || !keys.includes(key)) continue;
    const content = /content\s*=\s*"([^"]*)"|content\s*=\s*'([^']*)'/i.exec(tag);
    const value = content?.[1] ?? content?.[2];
    if (value) return decode(value);
  }
}

/** 相手サイトの meta から説明文を取得する（サーバー側・1日キャッシュ。失敗時は空） */
export async function getSiteMeta(url: string): Promise<SiteMeta> {
  try {
    const res = await fetch(url, {
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(8000),
      headers: { Accept: "text/html" },
    });
    if (!res.ok) return {};
    const html = (await res.text()).slice(0, 300_000);
    return {
      title:
        pickMeta(html, ["og:title", "twitter:title"]) ??
        (/<title[^>]*>([^<]*)<\/title>/i.exec(html)?.[1] ? decode(/<title[^>]*>([^<]*)<\/title>/i.exec(html)![1]) : undefined),
      description: pickMeta(html, ["description", "og:description", "twitter:description"]),
      image: pickMeta(html, ["og:image", "twitter:image"]),
    };
  } catch {
    return {};
  }
}

/** Works のリポジトリ URL → OGP 画像 URL（取得できなければ含まれない） */
export async function getWorkImages(urls: readonly (string | undefined)[]) {
  const entries = await Promise.all(
    urls.filter((u): u is string => !!u).map(async (u) => [u, (await getSiteMeta(u)).image] as const),
  );
  return Object.fromEntries(entries.filter(([, image]) => image)) as Record<string, string>;
}

export async function getMutualLinks() {
  return Promise.all(mutualLinks.map(async (l) => ({ ...l, meta: await getSiteMeta(l.url) })));
}
