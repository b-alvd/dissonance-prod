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

  return (
    <>
      <PageHeader ep={ep} title="Résumé et univers" />
      <div className="grid g-12">
        <section className="panel span-7">
          <div className="panel-head"><h2 className="h2">Résumé</h2></div>
          <div className="panel-body prose">
            {ep.summary.map((p, i) => <p key={i}>{p}</p>)}
          </div>
        </section>

        <div className="span-5 grid" style={{ alignContent: "start" }}>
          {ep.commonEnding && (
            <section className="panel">
              <div className="panel-head"><h2 className="h2">Point commun à toutes les fins</h2></div>
              <div className="panel-body"><p className="quote" style={{ margin: 0 }}>{ep.commonEnding}</p></div>
            </section>
          )}
          {ep.sections.map((sec) => (
            <section className="panel" key={sec.title}>
              <div className="panel-head"><h2 className="h2">{sec.title}</h2></div>
              <div className="panel-body prose">
                {sec.items.map((it, i) => (
                  <p key={i} style={{ fontSize: 15.5 }}>{it.term && <span className="term">{it.term}</span>}{it.text}</p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  );
}
