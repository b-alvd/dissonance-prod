import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { getEpisode } from "@/data/series";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Personnages · ${ep.title}` : "Personnages" };
}

export default async function Personnages({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();

  return (
    <>
      <PageHeader ep={ep} title="Personnages" lead={ep.actingIntro} />
      <div className="cards">
        {ep.characters.map((c) => (
          <article className="panel panel-body char" key={c.name}>
            <h3>{c.name}{c.age && <span className="muted" style={{ fontSize: 14, marginLeft: 10, fontFamily: "var(--font-ui)" }}>{c.age}</span>}</h3>
            <p className="role">{c.role}</p>
            <dl>
              {c.look && <div><dt>Dessin</dt><dd>{c.look}</dd></div>}
              {c.acting && <div><dt>Jeu</dt><dd>{c.acting}</dd></div>}
            </dl>
          </article>
        ))}
      </div>
    </>
  );
}
