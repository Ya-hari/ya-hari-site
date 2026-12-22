import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Technologies } from "@/components/technologies";
import { Works } from "@/components/works";
import { VelocityMarquee } from "@/components/velocity-marquee";
import { MutualSection } from "@/components/mutual-section";
import { LinksSection } from "@/components/links-section";
import { ContactSection } from "@/components/contact-section";
import type { Metadata } from "next";
import { content } from "@/lib/content";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TITLE } from "@/lib/seo";
import { getWorkImages } from "@/lib/site-meta";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: SITE_NAME, locale: "ja_JP", title: SITE_TITLE, description: SITE_DESCRIPTION },
  twitter: { card: "summary_large_image", title: SITE_TITLE, description: SITE_DESCRIPTION },
};

export default async function Home() {
  const images = await getWorkImages(content.ja.works.map((w) => w.href));

  return (
    <main>
      <Hero />
      <About />
      <Technologies />
      <Works images={images} />
      <VelocityMarquee />
      <MutualSection />
      <LinksSection />
      <ContactSection />
    </main>
  );
}
