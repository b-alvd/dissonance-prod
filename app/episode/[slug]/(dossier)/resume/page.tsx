import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getEpisode } from "@/data/series";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Résumé · ${ep.title}` : "Résumé" };
}

export default async function Resume({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  const sujet = ep.sections.find((s) => s.title === "Le sujet")?.items[0]?.text;

  return (
    <>
      <PageHeader ep={ep} title="Résumé" lead={sujet} />
      <section className="panel resume">
        <div className="panel-body prose">
          {ep.summary.map((p, i) => <p key={i}>{p}</p>)}
          {ep.commonEnding && <p className="quote">{ep.commonEnding}</p>}
        </div>
      </section>
    </>
  );
}
