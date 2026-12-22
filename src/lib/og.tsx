import { ImageResponse } from "next/og";
import type { PageInfo } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-config";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

const BG = "#f9f9f8";
const FG = "#050506";

/**
 * Google Fonts から、text に含まれる文字だけの TTF を取る（画像に使う文字だけなので数 KB で済む）。
 * ビルド時に1回だけ実行される。取れなければ null を返し、標準フォントで描く。
 */
async function loadFont(family: string, weight: number, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}:wght@${weight}&text=${encodeURIComponent(text)}`)
    ).text();
    const src = /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/.exec(css)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/** 見出しの長さに合わせて文字の大きさを決める（「MUTUAL LINKS」でも横に収まるように） */
const headingSize = (s: string) => (s.length <= 5 ? 220 : s.length <= 8 ? 168 : 124);

/** サブページの OGP 画像。サイトと同じ白黒で、大きな見出し・説明文・URL の帯を描く */
export async function renderOgImage(page: PageInfo) {
  const url = `${SITE_URL.host}${page.path}`;
  const top = "Yahari.";
  const meta = `PORTFOLIO — ${new Date().getFullYear()}`;

  const [inter, noto, mono] = await Promise.all([
    loadFont("Inter", 800, page.heading + top),
    // 「…」は 2 行で切ったときの省略記号
    loadFont("Noto+Sans+JP", 500, page.description + "…"),
    loadFont("JetBrains+Mono", 500, top + meta + url + "→"),
  ]);
  const fonts = [
    inter && { name: "Inter", data: inter, weight: 800 as const, style: "normal" as const },
    noto && { name: "Noto Sans JP", data: noto, weight: 500 as const, style: "normal" as const },
    mono && { name: "JetBrains Mono", data: mono, weight: 500 as const, style: "normal" as const },
  ].filter((f) => !!f);

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: BG, color: FG }}>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, padding: "52px 72px 40px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontFamily: "JetBrains Mono" }}>
            <span style={{ fontSize: 40, letterSpacing: "0.04em" }}>{top}</span>
            <span style={{ fontSize: 20, letterSpacing: "0.08em" }}>{meta}</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", flexGrow: 1 }}>
            <span
              style={{
                fontFamily: "Inter",
                fontWeight: 800,
                fontSize: headingSize(page.heading),
                lineHeight: 0.9,
                letterSpacing: "-0.04em",
              }}
            >
              {page.heading}
            </span>
            <span
              style={{
                marginTop: 28,
                maxWidth: 1000,
                fontFamily: "Noto Sans JP",
                fontSize: 28,
                lineHeight: 1.55,
                // 長い説明は2行で切る
                display: "block",
                lineClamp: 2,
              }}
            >
              {page.description}
            </span>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            height: 76,
            padding: "0 72px",
            background: FG,
            color: BG,
            fontFamily: "JetBrains Mono",
            fontSize: 26,
          }}
        >
          <span>{url}</span>
          <span>→</span>
        </div>
      </div>
    ),
    { ...OG_SIZE, fonts },
  );
}
