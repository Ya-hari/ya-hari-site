# Yahari. — Portfolio

Next.js (App Router) / Tailwind CSS v4 / shadcn/ui / GSAP / Lenis

## 開発

```bash
bun install
bun run dev      # http://localhost:3000
bun run typecheck
bun run build
```

## 環境変数

`.env.example` を `.env.local` にコピーして設定します（Vercel では Project Settings → Environment Variables）。

| 変数 | 用途 | 必須 |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | canonical / OGP / sitemap の URL（例: `https://ya-hari.skyia.jp`） | 推奨 |
| `LASTFM_API_KEY` | Last.fm API キー（`/about/music` とホームの Listening） | 音楽表示に必要 |
| `LASTFM_USER` | Last.fm のユーザー名 | 音楽表示に必要 |

Last.fm の 2 つが無い場合、Listening セクションは非表示、`/about/music` は「取得できません」表示になります。

## Vercel へのデプロイ

1. Vercel で GitHub リポジトリを Import（Framework Preset は Next.js が自動検出されます）
2. 上の環境変数を Production / Preview に設定
3. Deploy

外部データ（相互リンクのメタ・GitHub の OGP・GitHub の草・Last.fm）はサーバー側で取得し、ISR でキャッシュされます。
