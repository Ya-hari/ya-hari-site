import { Reveal } from "@/components/reveal";

/** 余白を持たない本文ラッパー（About 配下など、親の layout が余白を持つページ用） */
export function PageBody({ children }: { children: React.ReactNode }) {
  return <Reveal>{children}</Reveal>;
}
