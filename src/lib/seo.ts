import type { Metadata } from "next";
import { EMAIL, GITHUB, X_URL, content, technologies } from "@/lib/content";
import { SITE_URL } from "@/lib/site-config";

export const SITE_NAME = "Yahari.";
export const SITE_TITLE = "Yahari. | Portfolio";
export const SITE_DESCRIPTION =
  "やーはり（Ya-hari）のポートフォリオサイト。東京の学生エンジニアとして、OSS や Web アプリケーションの開発をしています。";
export const X_HANDLE = "@Yaaaaahari";

export type PageInfo = {
  path: `/${string}`;
  /** <title> と og:title に使う名前 */
  title: string;
  /** OGP 画像に大きく描く見出し */
  heading: string;
  description: string;
};

/** サブページの情報。metadata・OGP 画像・パンくずリストがここを共有する */
export const PAGES = {
  about: {
    path: "/about",
    title: "About",
    heading: "ABOUT",
    description:
      "やーはり（Ya-hari）のプロフィール。東京の学生エンジニアとして OSS や Web アプリケーションを開発しています。使っている技術と GitHub での活動もまとめています。",
  },
  works: {
    path: "/works",
    title: "Works",
    heading: "WORKS",
    description:
      "やーはりが開発してきたもの。Senri、KinaMoci、BlueArchiveAPI、Alt-bot など、OSS・Web アプリケーション・Discord Bot の一覧です。",
  },
  kubernetes: {
    path: "/kubernetes",
    title: "Kubernetes",
    heading: "K8S",
    description:
      "やーはりが Kubernetes を愛している理由を語るページ。宣言的な設計、Reconcile Loop、自己修復、拡張性など、好きなところを並べました。",
  },
  mutualLinks: {
    path: "/mutual-links",
    title: "Mutual Links",
    heading: "MUTUAL LINKS",
    description: "やーはりのサイトと相互リンクしているサイトの一覧と、リンク用のサイトバナーです。",
  },
  links: {
    path: "/links",
    title: "Links",
    heading: "LINKS",
    description: "やーはりの GitHub・X・メールなど、各サービスへのリンク集です。",
  },
  contact: {
    path: "/contact",
    title: "Contact",
    heading: "CONTACT",
    description:
      "やーはりへの連絡先。お仕事のご相談、OSS への参加、ちょっとした雑談などは、メール・GitHub・X からお気軽にどうぞ。",
  },
} as const satisfies Record<string, PageInfo>;

/**
 * ページごとの metadata。canonical と og:url / og:title をそのページのものにする。
 * openGraph.images は書かない（書くと opengraph-image ファイルより優先されてしまう）。
 */
export function pageMetadata(page: PageInfo): Metadata {
  const fullTitle = `${page.title} | ${SITE_NAME}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path },
    openGraph: {
      type: "website",
      url: page.path,
      siteName: SITE_NAME,
      locale: "ja_JP",
      title: fullTitle,
      description: page.description,
    },
    twitter: { card: "summary_large_image", creator: X_HANDLE, title: fullTitle, description: page.description },
  };
}

// ---- 構造化データ（JSON-LD） ----

const abs = (path: string) => new URL(path, SITE_URL).href;
export const PERSON_ID = abs("/#person");
export const WEBSITE_ID = abs("/#website");

/** サイトの持ち主。全ページ共通の @graph と、About の ProfilePage の両方で使う */
function personNode() {
  const ja = content.ja;
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: ja.about.name,
    alternateName: ["Ya-hari", "Yahari"],
    url: abs("/"),
    image: abs("/icon.png"),
    jobTitle: ja.about.role,
    description: SITE_DESCRIPTION,
    email: `mailto:${EMAIL}`,
    address: { "@type": "PostalAddress", addressLocality: "Tokyo", addressCountry: "JP" },
    knowsAbout: [...new Set(technologies.flatMap((g) => g.items))],
    sameAs: [GITHUB, X_URL],
  };
}

/** 全ページ共通：サイトと、その持ち主（Person） */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      personNode(),
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: abs("/"),
        name: SITE_NAME,
        alternateName: [SITE_TITLE, "やーはりのポートフォリオ"],
        description: SITE_DESCRIPTION,
        inLanguage: "ja",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}

/** サブページ：パンくずリスト（ホーム › ページ） */
export function breadcrumbJsonLd(page: PageInfo) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: SITE_NAME, item: abs("/") },
      { "@type": "ListItem", position: 2, name: page.title, item: abs(page.path) },
    ],
  };
}

/**
 * About：プロフィールページ。
 * mainEntity は @id の参照だけにせず、Person を中に書く
 * （Google のリッチリザルトの判定が、別の script タグの @id までたどるとは限らないため）
 */
export function profilePageJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: abs(PAGES.about.path),
    name: `${PAGES.about.title} | ${SITE_NAME}`,
    description: PAGES.about.description,
    inLanguage: "ja",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personNode(),
  };
}

/** Works：作品の一覧（各作品はリポジトリを持つソースコード） */
export function worksJsonLd(images: Record<string, string> = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: abs(PAGES.works.path),
    name: `${PAGES.works.title} | ${SITE_NAME}`,
    description: PAGES.works.description,
    inLanguage: "ja",
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: content.ja.works.map((w, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "SoftwareSourceCode",
          name: w.name,
          description: w.body,
          ...(w.href ? { url: w.href, codeRepository: w.href } : {}),
          ...(w.href && images[w.href] ? { image: images[w.href] } : {}),
          author: { "@id": PERSON_ID },
        },
      })),
    },
  };
}
