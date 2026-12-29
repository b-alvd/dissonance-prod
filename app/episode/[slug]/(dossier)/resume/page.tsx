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
  const notes = ep.sections.filter((s) => s.title !== "Le sujet");

  return (
    <>
      <PageHeader ep={ep} title="Résumé" />
      <div className="resume">
        <article className="resume-text">
          {ep.summary.map((p, i) => <p key={i}>{p}</p>)}
        </article>

        <aside className="resume-side">
          {sujet && (
            <section>
              <div className="label">Le sujet</div>
              <p className="resume-sujet">{sujet}</p>
            </section>
          )}
          {notes.map((n) => (
            <section key={n.title}>
              <div className="label">{n.title}</div>
              <div className="resume-note">
                {n.items.map((it, i) => (
                  <p key={i}>{it.term && <b>{it.term}. </b>}{it.text}</p>
                ))}
              </div>
            </section>
          ))}
          {ep.commonEnding && (
            <section>
              <div className="label">Dans toutes les fins</div>
              <p className="quote" style={{ margin: "8px 0 0" }}>{ep.commonEnding.replace(/^Dans (toutes les fins|chaque fin), /, "").replace(/^./, (m) => m.toUpperCase()).replace(/« /g, "«\u00a0").replace(/ »/g, "\u00a0»")}</p>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
