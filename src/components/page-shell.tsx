import { Reveal } from "@/components/reveal";

/** サブページ共通の枠。ヘッダー分の余白と、スクロール表示用の Reveal を持つ */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <Reveal className="px-6 pt-36 md:px-20 md:pt-44">{children}</Reveal>
    </main>
  );
}
