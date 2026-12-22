"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Send } from "lucide-react";
import { GitHubLogo, XLogo } from "@/components/brand-icons";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { EMAIL, GITHUB, X_URL } from "@/lib/content";

const field =
  "w-full border border-foreground bg-transparent px-4 py-3 text-base outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background";

/** 送信ボタンの状態。idle → flying（紙飛行機が飛ぶ）→ sent（メールアプリを開いた）→ しばらくして idle */
type Phase = "idle" | "flying" | "sent";

export function ContactPage() {
  const { t, lang } = useLang();
  const c = t.contact;
  const reduce = useReducedMotion();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [phase, setPhase] = useState<Phase>("idle");
  const mailto = useRef("");
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const openMail = () => {
    window.location.href = mailto.current;
    setPhase("sent");
    clearTimeout(resetTimer.current);
    resetTimer.current = setTimeout(() => setPhase("idle"), 4000);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phase === "flying") return;
    const subject = encodeURIComponent(`Contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} <${form.email}>`);
    mailto.current = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    // 動きを減らす設定なら、飛ばさずにすぐ開く
    if (reduce) openMail();
    else setPhase("flying");
  };

  return (
    <PageShell>
      <SectionHeading title="CONTACT" index="06" as="h1" />

      <a
        data-reveal
        href={`mailto:${EMAIL}`}
        className="mt-10 block text-[clamp(2rem,8.5vw,8rem)] leading-none font-bold tracking-tight break-all underline-offset-8 hover:underline"
      >
        {EMAIL}
      </a>

      <div className="mt-14 grid gap-12 md:grid-cols-[1fr_1.4fr]">
        {/* SNS：ロゴと名前を大きく出し、行全体をリンクにする（ホバーで白黒反転） */}
        <ul className="self-start border-t border-foreground">
          {[
            { label: "X", note: lang === "ja" ? "旧 Twitter" : "formerly Twitter", handle: "@Yaaaaahari", href: X_URL, Logo: XLogo },
            { label: "GitHub", note: "Code", handle: "@Ya-hari", href: GITHUB, Logo: GitHubLogo },
          ].map(({ label, note, handle, href, Logo }) => (
            <li key={label} data-reveal className="border-b border-foreground">
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label}（${handle}）`}
                className="group flex items-center gap-4 px-2 py-5 transition-colors hover:bg-foreground hover:text-background md:gap-5 md:px-4"
              >
                <Logo className="size-10 shrink-0 md:size-12" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-3">
                    <span className="text-4xl leading-none font-bold tracking-tight md:text-5xl">{label}</span>
                    <span className="font-mono text-xs opacity-70">{note}</span>
                  </span>
                  <span className="mt-2 block truncate font-mono text-sm md:text-base">{handle}</span>
                </span>
                <ArrowUpRight
                  className="size-7 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:size-8"
                  aria-hidden
                />
              </a>
            </li>
          ))}
        </ul>

        <form data-reveal onSubmit={onSubmit} className="space-y-5">
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.name}</span>
            <input
              required
              className={field}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.email}</span>
            <input
              required
              type="email"
              className={field}
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-mono text-xs">{c.form.message}</span>
            <textarea
              required
              rows={6}
              className={field}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <div className="flex items-center gap-4">
            <Button type="submit" aria-disabled={phase === "flying"} className="relative min-w-36">
              {/* 文字の入れ替えは、ボタンの中で上下に抜けるよう切り取る */}
              <span className="relative block overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={phase === "sent" ? "sent" : phase === "flying" ? "flying" : "send"}
                    className="block"
                    initial={{ y: "110%" }}
                    animate={{ y: "0%" }}
                    exit={{ y: "-110%" }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {phase === "sent" ? `✓ ${c.form.sent}` : phase === "flying" ? "\u00a0" : c.form.send}
                  </motion.span>
                </AnimatePresence>
              </span>
              {/* 紙飛行機：少し沈んでから、右上へ飛び去る。飛び終わったらメールアプリを開く */}
              {phase === "flying" && (
                <motion.span
                  aria-hidden
                  className="pointer-events-none absolute top-1/2 left-1/2 -mt-2 -ml-2"
                  initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
                  animate={{ x: [0, -14, 320], y: [0, 6, -260], rotate: [0, -8, -18], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1], times: [0, 0.25, 1] }}
                  onAnimationComplete={openMail}
                >
                  <Send className="size-4" />
                </motion.span>
              )}
            </Button>
            <span className="text-xs">{c.note}</span>
          </div>
        </form>
      </div>
    </PageShell>
  );
}
