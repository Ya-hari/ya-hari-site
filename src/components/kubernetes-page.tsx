"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import type { Lang } from "@/lib/content";

const copy = {
  ja: {
    eyebrow: "LOVE LETTER / 愛の告白",
    lead: "Kubernetes を、心の底から愛しています。",
    sub: "コンテナを動かすだけの道具じゃない。「あるべき姿」を宣言すれば、世界のほうがそれに合わせて動いてくれる。その思想に、完全に惚れています。",
    reasonsTitle: "REASONS TO LOVE",
    reasons: [
      ["宣言的である", "「どうやるか」ではなく「どうあってほしいか」を書く。YAML 一枚が、そのまま理想の世界の設計図になる。"],
      ["Reconcile Loop が尊い", "現実と理想のズレを見つけたら、黙って直す。コントローラーは今日も健気に働き続けている。"],
      ["落ちても、勝手に立ち上がる", "Pod が死んでも、ノードが消えても、また立ち上がる。この安心感を知ってしまったらもう戻れない。"],
      ["スケールが一行で済む", "replicas を書き換えるだけ。増やすのも減らすのも、拍子抜けするほど簡単。"],
      ["拡張できる", "CRD と Operator で、Kubernetes 自身に新しい概念を教えられる。この懐の深さがたまらない。"],
      ["エコシステムが楽しい", "知れば知るほど、触りたいものが増えていく。学びが終わらないところも含めて好き。"],
    ],
    termTitle: "$ kubectl get love",
    term: [
      ["NAME", "READY", "STATUS", "RESTARTS", "AGE"],
      ["yahari-love", "∞/∞", "Running", "0", "forever"],
    ],
    outro: "今日も、これからも、kubectl apply しながら生きていきます。",
    back: "← Home",
  },
  en: {
    eyebrow: "LOVE LETTER",
    lead: "I love Kubernetes with all my heart.",
    sub: "It's not just a tool for running containers. Declare how the world should look, and the world bends to match. I'm completely sold on that idea.",
    reasonsTitle: "REASONS TO LOVE",
    reasons: [
      ["It's declarative", "You write what you want, not how to get there. A single YAML file is a blueprint of your ideal world."],
      ["The reconcile loop is beautiful", "Spot a gap between reality and intent, quietly fix it. Controllers keep doing this, every single day."],
      ["Fall down, get back up", "Pods die, nodes vanish, and things come back on their own. Once you feel that safety, there's no going back."],
      ["Scaling is one line", "Change replicas. Up or down, it's almost suspiciously easy."],
      ["It's extensible", "With CRDs and Operators you can teach Kubernetes new concepts. I adore that depth."],
      ["The ecosystem is fun", "The more I learn, the more I want to try. I love that the learning never ends."],
    ],
    termTitle: "$ kubectl get love",
    term: [
      ["NAME", "READY", "STATUS", "RESTARTS", "AGE"],
      ["yahari-love", "∞/∞", "Running", "0", "forever"],
    ],
    outro: "Today and every day after, I'll keep living by kubectl apply.",
    back: "← Home",
  },
} satisfies Record<Lang, unknown>;

export function KubernetesPage() {
  const { lang } = useLang();
  const c = copy[lang];
  const term = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from("[data-k8s-letter]", { yPercent: 110, duration: 1, stagger: 0.08, ease: "power4.out", delay: 0.2 });
      // 舵輪が回り続ける
      gsap.to("[data-wheel]", { rotation: 360, duration: 24, repeat: -1, ease: "none", transformOrigin: "50% 50%" });
    },
    { scope: term },
  );

  return (
    <PageShell>
      <div ref={term}>
        <p className="font-mono text-xs tracking-wide">{c.eyebrow}</p>

        <div className="mt-4 flex items-center gap-4 md:gap-8">
          <h1
            aria-label="K8S"
            className="text-[clamp(5rem,26vw,22rem)] leading-[0.85] font-extrabold tracking-[-0.04em] select-none"
          >
            {["K", "8", "S"].map((l) => (
              <span key={l} aria-hidden className="inline-block overflow-hidden align-bottom">
                <span data-k8s-letter className="inline-block">
                  {l}
                </span>
              </span>
            ))}
          </h1>
          <svg
            data-wheel
            aria-hidden
            viewBox="0 0 100 100"
            className="size-[clamp(4rem,16vw,13rem)] shrink-0"
          >
            <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="6" />
            <circle cx="50" cy="50" r="9" fill="currentColor" />
            {Array.from({ length: 7 }, (_, i) => (
              <g key={i} transform={`rotate(${(360 / 7) * i} 50 50)`}>
                <line x1="50" y1="50" x2="50" y2="8" stroke="currentColor" strokeWidth="5" />
                <circle cx="50" cy="8" r="5" fill="currentColor" />
              </g>
            ))}
          </svg>
        </div>

        <p data-reveal className="mt-10 text-[clamp(1.5rem,3.2vw,2.75rem)] leading-snug font-bold">
          {c.lead}
        </p>
        <p data-reveal className="mt-4 max-w-2xl text-lg leading-relaxed">
          {c.sub}
        </p>
      </div>

      <h2 data-reveal className="mt-24 font-mono text-xs tracking-wide">
        {c.reasonsTitle}
      </h2>
      <ol className="mt-4 border-t border-foreground">
        {c.reasons.map(([title, body], i) => (
          <li
            key={title}
            data-reveal
            className="grid gap-2 border-b border-foreground py-6 md:grid-cols-[4rem_1fr_1.4fr] md:items-baseline md:gap-8"
          >
            <span className="font-mono text-xs">{String(i + 1).padStart(2, "0")}</span>
            <h3 className="text-2xl leading-tight font-bold md:text-3xl">{title}</h3>
            <p className="text-base leading-relaxed">{body}</p>
          </li>
        ))}
      </ol>

      <div
        data-reveal
        className="mt-20 -mx-6 bg-foreground px-6 py-10 font-mono text-background md:-mx-20 md:px-20"
      >
        <p className="text-sm opacity-70">{c.termTitle}</p>
        <div className="mt-4 overflow-x-auto">
          <table className="text-left text-sm md:text-lg">
            <tbody>
              {c.term.map((row, r) => (
                <tr key={r} className={r === 0 ? "opacity-70" : ""}>
                  {row.map((cell, i) => (
                    <td key={i} className="pr-8 pb-1 whitespace-nowrap">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p data-reveal className="mt-14 text-2xl leading-snug font-bold md:text-4xl">
        {c.outro}
      </p>
      <Button data-reveal className="mt-8" variant="outline" asChild>
        <Link href="/">{c.back}</Link>
      </Button>
    </PageShell>
  );
}
