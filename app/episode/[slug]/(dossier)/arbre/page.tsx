import { notFound } from "next/navigation";
import ChoiceTree from "@/components/ChoiceTree";
import PageHeader from "@/components/PageHeader";
import { getEpisode } from "@/data/series";
import { actTone, analyze } from "@/lib/graph";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Arbre à choix · ${ep.title}` : "Arbre à choix" };
}

export default async function Arbre({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ chemin?: string; scene?: string }>;
}) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  const { chemin, scene } = await searchParams;
  const a = analyze(ep);
  const ids = new Set(ep.scenes.map((s) => s.id));
  const path = (chemin ?? "").split("-").map(Number).filter((n) => ids.has(n));
  const tones = Object.fromEntries(ep.acts.map((act) => [act.id, actTone(ep, act.id)]));

  return (
    <>
      <PageHeader ep={ep} title="Arbre à choix" />
      <ChoiceTree
        key={`${chemin ?? ""}|${scene ?? ""}`}
        ep={ep}
        tones={tones}
        through={a.through}
        pathCount={a.pathCount}
        initialPath={path}
        initialScene={scene && ids.has(Number(scene)) ? Number(scene) : undefined}
      />
    </>
  );
}
