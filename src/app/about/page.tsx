import type { Metadata } from "next";
import { AboutPage } from "@/components/about-page";
import { getContributions } from "@/lib/github-contrib";

export const metadata: Metadata = { title: "About" };

export default async function Page() {
  return <AboutPage contrib={await getContributions("Ya-hari")} />;
}
