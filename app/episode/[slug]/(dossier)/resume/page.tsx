import Link from "next/link";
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
  // Les personnages qui ont un âge sont ceux qu'on suit ; les autres sont secondaires.
  const main = ep.characters.filter((c) => c.age).slice(0, 4);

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
          <section>
            <div className="label">Personnages</div>
            <ul className="resume-chars">
              {main.map((c) => (
                <li key={c.name}><b>{c.name}</b><span>{c.role.split(".")[0]}.</span></li>
              ))}
            </ul>
            <Link href={`/episode/${ep.slug}/personnages`} className="btn btn-sm" style={{ marginTop: 12 }}>Tous les personnages</Link>
          </section>
          {ep.commonEnding && (
            <section>
              <div className="label">Dans toutes les fins</div>
              <p className="quote" style={{ margin: "8px 0 0" }}>{ep.commonEnding.replace(/^Dans toutes les fins, /, "").replace(/^./, (m) => m.toUpperCase())}</p>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}
