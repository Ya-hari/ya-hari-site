import { FooterWordmark } from "@/components/footer-wordmark";
import { TokyoClock } from "@/components/tokyo-clock";
import { EMAIL, GITHUB, X_URL } from "@/lib/content";

/** 全ページ共通。ページの最下部（内容が短いときも画面の下端）に置く */
export function Footer() {
  return (
    <footer className="mt-24 border-t border-foreground md:mt-32">
      <div className="@container overflow-hidden px-6 pt-10 md:px-20 md:pt-14">
        <FooterWordmark />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-foreground px-6 py-6 font-mono text-xs md:px-20">
        <p>© 2026 Yahari.</p>
        <TokyoClock />
        <div className="flex gap-5">
          <a className="underline-offset-4 hover:underline" href={GITHUB} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="underline-offset-4 hover:underline" href={X_URL} target="_blank" rel="noreferrer">
            X
          </a>
          <a className="underline-offset-4 hover:underline" href={`mailto:${EMAIL}`}>
            Mail
          </a>
        </div>
      </div>
    </footer>
  );
}
