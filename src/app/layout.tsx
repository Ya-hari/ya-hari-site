import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import { LangProvider } from "@/components/lang-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PageTransition } from "@/components/page-transition";
import { JsonLd } from "@/components/json-ld";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE, X_HANDLE, siteJsonLd } from "@/lib/seo";
import { themeInitScript } from "@/lib/theme";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const noto = Noto_Sans_JP({ variable: "--font-noto", subsets: ["latin"], display: "swap" });

/**
 * 全ページ共通の metadata。
 * canonical・og:url・og:title はページごとに seo.ts の pageMetadata で出す
 * （ここに書くと全ページに引き継がれ、全ページが「正規 URL はホーム」と宣言してしまう）。
 * OGP 画像は opengraph-image / twitter-image ファイルで出すので、ここには書かない
 * （書くとファイルより優先され、全ページが同じ画像になる）。
 */
export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: SITE_TITLE, template: `%s | ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "やーはり (Ya-hari)", url: SITE_URL }],
  creator: "やーはり (Ya-hari)",
  publisher: "やーはり (Ya-hari)",
  keywords: ["やーはり", "Ya-hari", "Yahari", "ポートフォリオ", "エンジニア", "OSS", "Kubernetes", "TypeScript", "Go", "Rust"],
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "ja_JP" },
  twitter: { card: "summary_large_image", creator: X_HANDLE },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

/** スマホのアドレスバーなどの色。OS のライト / ダークに合わせる */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f9f9f8" },
    { media: "(prefers-color-scheme: dark)", color: "#050506" },
  ],
  colorScheme: "light dark",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: テーマ用のスクリプトが、描画前に html へ dark を付けるため
    <html lang="ja" className={`${inter.variable} ${mono.variable} ${noto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <JsonLd data={siteJsonLd()} />
      </head>
      <body className="relative flex min-h-screen flex-col bg-background text-foreground antialiased">
        <LangProvider>
          <SmoothScroll />
          <Header />
          <PageTransition />
          <div className="flex-1">{children}</div>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
