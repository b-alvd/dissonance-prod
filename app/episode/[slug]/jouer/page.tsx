import { notFound } from "next/navigation";
import Player from "@/components/Player";
import { FORMAT, getEpisode } from "@/data/series";
import { analyze } from "@/lib/graph";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Jouer · ${ep.title}` : "Jouer" };
}

export default async function Jouer({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ depuis?: string }>;
}) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  const { depuis } = await searchParams;
  const from = depuis ? Number(depuis) : undefined;
  const a = analyze(ep);
  return (
    <Player
      key={from ?? "start"}
      ep={ep}
      from={from}
      minChoices={FORMAT.minChoices}
      maxChoices={FORMAT.maxChoices}
      facts={{ scenes: a.sceneCount, endings: a.endingCount, min: a.minChoices, max: a.maxChoices, time: a.playTime?.avg }}
    />
  );
}
