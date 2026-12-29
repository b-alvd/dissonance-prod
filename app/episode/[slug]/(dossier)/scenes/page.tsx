import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import PageHeader from "@/components/PageHeader";
import { getEpisode } from "@/data/series";
import { actTone, analyze, fmt, fmtTime, isDecision } from "@/lib/graph";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep ? `Scènes · ${ep.title}` : "Scènes" };
}

export default async function Scenes({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  const a = analyze(ep);
  const base = `/episode/${ep.slug}`;

  return (
    <>
      <PageHeader ep={ep} title="Scènes" />
      <div className="panel tbl-wrap">
        <table className="tbl">
          <thead>
            <tr>
              <th>N°</th><th>Scène</th><th>Durée</th><th className="opt-col">Acte</th><th className="opt-col">Arrive depuis</th><th>Mène à</th>
              <th className="opt-col">Répliques</th><th className="opt-col">Plans</th><th className="opt-col" title="Nombre de parcours qui passent par la scène">Parcours</th>
            </tr>
          </thead>
          <tbody>
            {ep.scenes.map((s) => {
              const act = ep.acts.find((x) => x.id === s.act);
              return (
                <tr key={s.id} className="row-link">
                  <td className="num">{s.id}</td>
                  <td><Link className="link" href={`${base}/scenes/${s.id}`} style={{ textDecoration: "none" }}>{s.title}</Link></td>
                  <td className="num" style={{ whiteSpace: "nowrap" }}>{s.duration ? fmtTime(s.duration) : ""}</td>
                  <td className="opt-col" style={{ whiteSpace: "nowrap" }}>
                    <span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, marginRight: 8, background: actTone(ep, s.act) }} />
                    <span className="muted">{act?.title}</span>
                  </td>
                  <td className="num opt-col">{a.parents[s.id]?.join(", ") || "début"}</td>
                  <td>
                    {s.ending ? <span className="tag tag-red">Fin</span>
                      : isDecision(s) ? s.choices.map((c) => c.to).join(", ")
                      : <span className="muted goto"><Arrow size={11} /> {s.goto}</span>}
                  </td>
                  <td className="num opt-col">{s.script.filter((l) => "c" in l).length}</td>
                  <td className="num opt-col">{s.drawing?.plans?.length ?? 0}</td>
                  <td className="num opt-col">{fmt(a.through[s.id] ?? 0)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
