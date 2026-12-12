import { notFound } from "next/navigation";
import EpisodeTabs from "@/components/EpisodeTabs";
import { EPISODES, getEpisode } from "@/data/series";

export function generateStaticParams() {
  return EPISODES.map((e) => ({ slug: e.slug }));
}

export default async function EpisodeLayout({ children, params }: { children: React.ReactNode; params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getEpisode(slug)) notFound();
  return (
    <>
      <EpisodeTabs slug={slug} />
      <div className="page">{children}</div>
    </>
  );
}
