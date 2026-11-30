import { AboutNav } from "@/components/about-nav";

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="px-6 pt-36 md:px-20 md:pt-44">
      <div className="flex flex-col gap-10 md:flex-row md:gap-16">
        <AboutNav />
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </main>
  );
}
