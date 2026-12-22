import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import { LangProvider } from "@/components/lang-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import { PageTransition } from "@/components/page-transition";
import { themeInitScript } from "@/lib/theme";
import { SITE_URL } from "@/lib/site-config";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const noto = Noto_Sans_JP({ variable: "--font-noto", subsets: ["latin"], display: "swap" });

const description = "やーはりのポートフォリオサイト。OSSやWebアプリケーションの開発をしています。";

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: { default: "Yahari. | Portfolio", template: "%s | Yahari." },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Yahari.",
    title: "Yahari. | Portfolio",
    description,
    images: [{ url: "/OGP.png", width: 1200, height: 630, alt: "Yahari. | Portfolio" }],
    locale: "ja_JP",
  },
  twitter: {
    card: "summary_large_image",
    title: "Yahari. | Portfolio",
    description,
    creator: "@Yaaaaahari",
    images: ["/OGP.png"],
  },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // suppressHydrationWarning: テーマ用のスクリプトが、描画前に html へ dark を付けるため
    <html lang="ja" className={`${inter.variable} ${mono.variable} ${noto.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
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
