import { EMAIL, GITHUB, X_URL } from "@/lib/content";

export type SocialLink = { label: string; handle: string; url: string };

/** 自分のプロフィール・連絡先へのリンク（相互リンクとは別） */
export const socialLinks: SocialLink[] = [
  { label: "GitHub", handle: "@Ya-hari", url: GITHUB },
  { label: "X", handle: "@Yaaaaahari", url: X_URL },
  { label: "Mail", handle: EMAIL, url: `mailto:${EMAIL}` },
];
