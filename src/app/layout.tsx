import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Noto_Sans_JP } from "next/font/google";
import { LangProvider } from "@/components/lang-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"], display: "swap" });
const noto = Noto_Sans_JP({ variable: "--font-noto", subsets: ["latin"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://ya-hari.skyia.jp";
const description = "やーはりのポートフォリオサイト。OSSやWebアプリケーションの開発をしています。";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Yahari. | Portfolio", template: "%s | Yahari." },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Yahari.",
    title: "Yahari. | Portfolio",
    description,
    locale: "ja_JP",
  },
  twitter: { card: "summary", title: "Yahari. | Portfolio", description, creator: "@Yaaaaahari" },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" className={`${inter.variable} ${mono.variable} ${noto.variable}`}>
      <body className="relative flex min-h-screen flex-col bg-background text-foreground antialiased">
        <LangProvider>
          <SmoothScroll />
          <Header />
          <div className="flex-1">{children}</div>
          <Footer />
        </LangProvider>
      </body>
    </html>
  );
}
