"use client";

import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";
import { EMAIL, GITHUB, X_URL } from "@/lib/content";

export function ContactSection() {
  const { t } = useLang();

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <SectionHeading title="CONTACT" index="07" />

      <div className="mt-10 md:ml-[3.5rem]">
        <a
          data-reveal
          href={`mailto:${EMAIL}`}
          className="block text-[clamp(1.75rem,6vw,5rem)] leading-none font-bold tracking-tight break-all underline-offset-8 hover:underline"
        >
          {EMAIL}
        </a>
        <p data-reveal className="mt-6 max-w-xl text-lg">
          {t.contact.lead}
        </p>
        <div data-reveal className="mt-8 flex flex-wrap items-center gap-8">
          <Button asChild>
            <Link href="/contact">{t.contact.button}</Link>
          </Button>
          <div className="flex gap-6 font-mono text-sm">
            <a className="underline-offset-4 hover:underline" href={GITHUB} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a className="underline-offset-4 hover:underline" href={X_URL} target="_blank" rel="noreferrer">
              X
            </a>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
