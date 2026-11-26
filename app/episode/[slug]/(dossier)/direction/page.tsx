import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getEpisode } from "@/data/series";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Direction artistique · ${ep.title}` : "Direction artistique" };
}

export default async function Direction({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();

  return (
    <>
      <PageHeader ep={ep} title="Direction artistique" />
      <div className="cards wide">
        {ep.visualNotes.map((sec) => (
          <section className="panel" key={sec.title}>
            <div className="panel-head"><h2 className="h2">{sec.title}</h2></div>
            <div className="panel-body prose">{sec.items.map((it, i) => <p key={i} style={{ fontSize: 15.5 }}>{it.text}</p>)}</div>
          </section>
        ))}
        {ep.readingNotes && (
          <section className="panel">
            <div className="panel-head"><h2 className="h2">Lire le script</h2></div>
            <div className="panel-body prose">{ep.readingNotes.map((p, i) => <p key={i} style={{ fontSize: 15.5 }}>{p}</p>)}</div>
          </section>
        )}
      </div>
    </>
  );
}
