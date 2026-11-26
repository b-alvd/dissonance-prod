import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeader from "@/components/PageHeader";
import { FORMAT, getEpisode } from "@/data/series";
import { actTone, analyze, fmt, isDecision, targets } from "@/lib/graph";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  return { title: ep?.title ?? "Épisode" };
}

export default async function Overview({ params }: { params: Promise<{ slug: string }> }) {
  const ep = getEpisode((await params).slug);
  if (!ep) notFound();
  const a = analyze(ep);
  const base = `/episode/${ep.slug}`;
  const scene = (id: number) => ep.scenes.find((s) => s.id === id)!;
  const ok = a.outOfFormat === 0;
  const histKeys = Object.keys(a.histogram).map(Number).sort((x, y) => x - y);
  const histMax = Math.max(...Object.values(a.histogram));
  const pct = (n: number) => fmt((n / a.pathCount) * 100);
  const maxEnd = Math.max(...a.endings.map((e) => e.paths));

  return (
    <>
      <PageHeader
        ep={ep}
        lead={ep.logline}
        actions={
          <>
            <Link href={`${base}/jouer`} className="btn btn-red">Jouer l&apos;épisode</Link>
            <Link href={`${base}/arbre`} className="btn">Arbre à choix</Link>
          </>
        }
      />

      <div className="grid g-12">
        <section className="panel span-12 stats">
          <div className="stat"><b>{a.sceneCount}</b><span>scènes</span></div>
          <div className="stat"><b>{a.endingCount}</b><span>fins</span></div>
          <div className="stat"><b>{fmt(a.pathCount)}</b><span>parcours possibles</span></div>
          <div className={`stat${ok ? "" : " warn"}`}><b>{a.minChoices} à {a.maxChoices}</b><span>choix par parcours</span></div>
          <div className="stat"><b>{fmt(a.avgChoices, 1)}</b><span>choix en moyenne</span></div>
        </section>

        <section className="panel span-5">
          <div className="panel-head">
            <h2 className="h2">Format</h2>
            <span className={`tag${ok ? "" : " tag-warn"}`}>{ok ? "Conforme" : "À revoir"}</span>
          </div>
          <div className="panel-body">
            <p style={{ margin: "0 0 18px", color: "var(--ink-2)" }}>
              {ok
                ? `Tous les parcours font entre ${FORMAT.minChoices} et ${FORMAT.maxChoices} choix.`
                : <>
                    <b style={{ color: "var(--ink)" }}>{a.outOfFormat} parcours sur {fmt(a.pathCount)}</b> ({pct(a.outOfFormat)} %) sortent de la fourchette de {FORMAT.minChoices} à {FORMAT.maxChoices} choix : {a.belowFormat} en ont moins, {a.aboveFormat} en ont plus.
                  </>}
            </p>
            <div className="hist">
              {histKeys.map((k) => (
                <div key={k} className={`bar${k < FORMAT.minChoices || k > FORMAT.maxChoices ? " out" : ""}`} title={`${a.histogram[k]} parcours à ${k} choix`}>
                  <span>{a.histogram[k]}</span>
                  <i style={{ height: `${(a.histogram[k] / histMax) * 72}%` }} />
                  <span className="k">{k}</span>
                </div>
              ))}
            </div>
            <p className="small dim" style={{ margin: "10px 0 0" }}>Nombre de parcours selon le nombre de choix.</p>
            {a.issues.length > 0 && <p className="small red" style={{ margin: "12px 0 0" }}>{a.issues.join(" ")}</p>}
          </div>
        </section>

        <section className="panel span-7">
          <div className="panel-head">
            <h2 className="h2">Fins</h2>
            <span className="small muted">part des parcours</span>
          </div>
          <div className="rows">
            {a.endings.map((e) => {
              const s = scene(e.id);
              return (
                <Link key={e.id} href={`${base}/scenes/${e.id}`} className="row end-row">
                  <span className="num muted">{e.id}</span>
                  <span>
                    <b style={{ fontWeight: 600 }}>{s.title}</b>
                    <span className="muted" style={{ display: "block", fontSize: 13.5 }}>{s.ending?.summary}</span>
                  </span>
                  <span style={{ display: "grid", gap: 4 }}>
                    <span className="small" style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(e.paths)} <span className="dim">· {pct(e.paths)} %</span></span>
                    <span className="meter"><i style={{ width: `${(e.paths / maxEnd) * 100}%` }} /></span>
                  </span>
                  <span className="small muted range" style={{ textAlign: "right" }}>{e.minChoices} à {e.maxChoices}</span>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="panel span-12">
          <div className="panel-head">
            <h2 className="h2">Structure</h2>
            <Link href={`${base}/scenes`} className="btn btn-ghost btn-sm">Toutes les scènes</Link>
          </div>
          <div className="acts">
            {ep.acts.map((act) => {
              const scenes = ep.scenes.filter((s) => s.act === act.id);
              return (
                <div className="act" key={act.id}>
                  <div className="act-head">
                    <i style={{ background: actTone(ep, act.id) }} />
                    <b>{act.title}</b>
                    <span>{scenes.length}</span>
                  </div>
                  <ul>
                    {scenes.map((s) => (
                      <li key={s.id}>
                        <Link href={`${base}/scenes/${s.id}`}>
                          <span className="n">{s.id}</span>
                          <span>{s.title}</span>
                          <span className="t">{s.ending ? "fin" : isDecision(s) ? `${s.choices.length} choix` : `→ ${targets(s)[0]}`}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
