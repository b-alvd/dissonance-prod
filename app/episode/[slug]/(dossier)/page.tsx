import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import PageHeader from "@/components/PageHeader";
import { FORMAT, getEpisode } from "@/data/series";
import { actTone, analyze, fmt, fmtPlay, isDecision, targets } from "@/lib/graph";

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
  const ok = a.inFormat;
  const histKeys = Object.keys(a.histogram).map(Number).sort((x, y) => x - y);
  const histMax = Math.max(...Object.values(a.histogram));
  const pct = (n: number) => fmt((n / a.pathCount) * 100);
  // Parts des fins au dixième, ajustées pour que le total fasse bien 100 % (méthode du plus fort reste).
  const endShares = (() => {
    const raw = a.endings.map((e) => (e.paths / a.pathCount) * 1000);
    const out = raw.map(Math.floor);
    let left = 1000 - out.reduce((x, y) => x + y, 0);
    // Deux fins qui ont autant de parcours gardent le même chiffre : on arrondit leur groupe ensemble ou pas du tout.
    const groups = new Map<number, number[]>();
    raw.forEach((r, i) => groups.set(r, [...(groups.get(r) ?? []), i]));
    [...groups].sort((x, y) => (y[0] % 1) - (x[0] % 1)).forEach(([, idx]) => { if (idx.length <= left) { idx.forEach((i) => out[i]++); left -= idx.length; } });
    return out.map((v) => fmt(v / 10, 1));
  })();
  const maxEnd = Math.max(...a.endings.map((e) => e.paths));

  return (
    <>
      <PageHeader ep={ep} lead={ep.logline} />

      <div className="grid g-12">
        <section className="panel span-12 stats">
          <div className="stat"><b>{a.sceneCount}</b><span>scènes</span></div>
          <div className="stat"><b>{a.endingCount}</b><span>fins</span></div>
          <div className="stat"><b>{fmt(a.pathCount)}</b><span>parcours possibles</span></div>
          <div className="stat"><b>{a.minChoices} à {a.maxChoices}</b><span>choix par parcours</span></div>
          <div className={`stat${ok ? "" : " warn"}`}><b>{fmt(a.avgChoices)}</b><span>choix en moyenne</span></div>
          {a.playTime && <div className="stat"><b>{fmtPlay(a.playTime.avg)}</b><span>par partie en moyenne</span></div>}
        </section>

        <div className="span-5 col">
        <section className="panel">
          <div className="panel-head">
            <h2 className="h2">Format</h2>
            <span className={`tag${ok ? "" : " tag-warn"}`}>{ok ? "Conforme" : "À revoir"}</span>
          </div>
          <div className="panel-body">
            <p style={{ margin: "0 0 18px", color: "var(--ink-2)" }}>
              <b style={{ color: "var(--ink)" }}>{fmt(a.avgChoices)} choix en moyenne</b> par parcours, pour une fourchette de {FORMAT.minChoices} à {FORMAT.maxChoices}.
              {a.outOfFormat > 0 && <> {a.outOfFormat} parcours sur {fmt(a.pathCount)} ({pct(a.outOfFormat)} %) en sortent : {a.belowFormat} en dessous, {a.aboveFormat} au-dessus.</>}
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

        {a.playTime && (
          <section className="panel">
            <div className="panel-head">
              <h2 className="h2">Durée</h2>
              <span className="small muted">estimée</span>
            </div>
            <dl className="times">
              <div><dt>Partie moyenne</dt><dd>{fmtPlay(a.playTime.avg)}</dd></div>
              <div><dt>La plus courte</dt><dd>{fmtPlay(a.playTime.min)}</dd></div>
              <div><dt>La plus longue</dt><dd>{fmtPlay(a.playTime.max)}</dd></div>
              <div><dt>Toutes les scènes à la suite</dt><dd>{fmtPlay(a.playTime.all)}</dd></div>
            </dl>
          </section>
        )}
        </div>

        <section className="panel span-7">
          <div className="panel-head">
            <h2 className="h2">Fins</h2>
            <span className="small muted">{a.playTime ? "part des parcours, choix et durée" : "part des parcours et choix"}</span>
          </div>
          <div className="rows">
            {a.endings.map((e, i) => {
              const s = scene(e.id);
              return (
                <Link key={e.id} href={`${base}/scenes/${e.id}`} className="row end-row">
                  <span className="num muted">{e.id}</span>
                  <span>
                    <b style={{ fontWeight: 600 }}>{s.title}</b>
                    <span className="muted" style={{ display: "block", fontSize: 13.5 }}>{s.ending?.summary}</span>
                  </span>
                  <span style={{ display: "grid", gap: 4 }}>
                    <span className="small" style={{ fontVariantNumeric: "tabular-nums" }}>{fmt(e.paths)} <span className="dim">· {endShares[i]} %</span></span>
                    <span className="meter"><i style={{ width: `${(e.paths / maxEnd) * 100}%` }} /></span>
                  </span>
                  <span className="small muted range">
                    <span>{e.minChoices} à {e.maxChoices} choix</span>
                    {a.playTime && <span>{fmt(e.minTime / 60)} à {fmt(e.maxTime / 60)} min</span>}
                  </span>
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
                          <span className="t">{s.ending ? "fin" : isDecision(s) ? `${s.choices.length} choix` : <><Arrow size={11} /> {targets(s)[0]}</>}</span>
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
