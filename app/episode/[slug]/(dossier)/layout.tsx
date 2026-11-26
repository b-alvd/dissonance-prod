import { notFound } from "next/navigation";
import { EPISODES, getEpisode } from "@/data/series";

export function generateStaticParams() {
  return EPISODES.map((e) => ({ slug: e.slug }));
}

export default async function EpisodeLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  if (!getEpisode((await params).slug)) notFound();
  return <div className="page">{children}</div>;
}
