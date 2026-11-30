import type { Metadata } from "next";
import { MusicView } from "@/components/music-view";
import { getMusic } from "@/lib/lastfm";

export const metadata: Metadata = { title: "Music" };

export default async function Page() {
  return <MusicView data={await getMusic()} />;
}
