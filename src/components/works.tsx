"use client";

import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { useLang } from "@/components/lang-provider";

/** images: リポジトリ URL → OGP 画像 URL */
export function Works({ images = {} }: { images?: Record<string, string> }) {
  const { t } = useLang();

  return (
    <Reveal className="px-6 pt-24 md:px-20 md:pt-32">
      <div className="relative">
        <SectionHeading title="SELECTED WORKS" index="03" />
        <Button data-reveal className="absolute right-0 bottom-0 z-30" asChild>
          <Link href="/works">{t.worksAll}</Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-x-8 gap-y-14 md:mr-[8.5rem] md:ml-[3.5rem] md:grid-cols-2">
        {t.works.map((w) => {
          const image = w.href ? images[w.href] : undefined;
          const body = (
            <>
              <div className="relative aspect-[454/288] w-full overflow-hidden bg-muted">
                {image && (
                  <Image
                    src={image}
                    alt={`${w.name} OGP`}
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 45vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <h3 className="mt-3 text-3xl leading-tight font-bold">{w.name}</h3>
              <p className="mt-1 text-xs">{w.body}</p>
            </>
          );
          return w.href ? (
            <a
              key={w.name}
              data-reveal
              href={w.href}
              target="_blank"
              rel="noreferrer"
              className="group block"
            >
              {body}
            </a>
          ) : (
            <article key={w.name} data-reveal>
              {body}
            </article>
          );
        })}
      </div>
    </Reveal>
  );
}
