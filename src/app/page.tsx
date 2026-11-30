import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Technologies } from "@/components/technologies";
import { Works } from "@/components/works";
import { ListeningSection } from "@/components/listening-section";
import { MutualSection } from "@/components/mutual-section";
import { LinksSection } from "@/components/links-section";
import { ContactSection } from "@/components/contact-section";
import { content } from "@/lib/content";
import { getWorkImages } from "@/lib/site-meta";

export default async function Home() {
  const images = await getWorkImages(content.ja.works.map((w) => w.href));

  return (
    <main>
      <Hero />
      <About />
      <Technologies />
      <Works images={images} />
      <ListeningSection />
      <MutualSection />
      <LinksSection />
      <ContactSection />
    </main>
  );
}
