import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { MutualLink, SiteMeta } from "@/lib/site-meta";

export function LinkCard({ link }: { link: MutualLink & { meta: SiteMeta } }) {
  const host = new URL(link.url).host;

  return (
    <a
      data-reveal
      href={link.url}
      target="_blank"
      rel="noreferrer"
      className="group flex h-full flex-col border border-foreground transition-colors hover:bg-foreground hover:text-background"
    >
      {link.image && (
        <Image
          src={link.image}
          alt={`${link.name} banner`}
          width={600}
          height={200}
          unoptimized={link.image.endsWith(".gif")}
          className="h-36 w-full border-b border-foreground object-cover"
        />
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-2xl leading-tight font-bold">{link.name}</h3>
          <ArrowUpRight className="size-5 shrink-0" aria-hidden />
        </div>
        {link.meta.description && (
          <p className="line-clamp-3 text-xs leading-relaxed">{link.meta.description}</p>
        )}
        <p className="mt-auto pt-2 font-mono text-[11px] opacity-70">{host}</p>
      </div>
    </a>
  );
}
