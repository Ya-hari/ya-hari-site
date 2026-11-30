import { EMAIL, GITHUB, X_URL } from "@/lib/content";

/** 全ページ共通。ページの最下部（内容が短いときも画面の下端）に置く */
export function Footer() {
  return (
    <footer className="mt-24 flex items-center justify-between border-t border-foreground px-6 py-6 font-mono text-xs md:mt-32 md:px-20">
      <p>© 2026 Yahari.</p>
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
    </footer>
  );
}
