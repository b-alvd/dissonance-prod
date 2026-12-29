import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import Chevron from "@/components/Chevron";
import PageHeader from "@/components/PageHeader";
import SceneView from "@/components/SceneView";
import { EPISODES, getEpisode } from "@/data/series";
import { analyze, fmt, fmtTime } from "@/lib/graph";

export function generateStaticParams() {
  return EPISODES.flatMap((e) => e.scenes.map((s) => ({ slug: e.slug, id: String(s.id) })));
}

type P = { params: Promise<{ slug: string; id: string }> };

export async function generateMetadata({ params }: P) {
  const { slug, id } = await params;
  const s = getEpisode(slug)?.scenes.find((x) => x.id === Number(id));
  return { title: s ? `${s.id}. ${s.title}` : "Scène" };
}

export default async function ScenePage({ params }: P) {
  const { slug, id } = await params;
  const ep = getEpisode(slug);
  const scene = ep?.scenes.find((s) => s.id === Number(id));
  if (!ep || !scene) notFound();
  const a = analyze(ep);
  const base = `/episode/${ep.slug}`;
  const idx = ep.scenes.indexOf(scene);
  const prev = ep.scenes[idx - 1];
  const next = ep.scenes[idx + 1];
  const act = ep.acts.find((x) => x.id === scene.act);
  const title = (n: number) => ep.scenes.find((s) => s.id === n)?.title ?? "?";

  return (
    <>
      <PageHeader ep={ep} title={`Scène ${scene.id}`} />
      <div className="reader">
        <div>
          <SceneView scene={scene} actLabel={act ? `${act.label}, ${act.title}` : undefined} drawingOpen />

          {scene.choices.length > 0 && (
            <div className="opts">
              {scene.choices.map((c, i) => (
                <Link key={c.to + c.label} href={`${base}/scenes/${c.to}`} className="opt">
                  <span className="i">{i + 1}</span><span>{c.label}</span><span className="to">{c.to}</span>
                </Link>
              ))}
            </div>
          )}
          {scene.goto != null && (
            <div className="opts">
              <Link className="opt" href={`${base}/scenes/${scene.goto}`}>
                <span className="i"><Arrow size={14} /></span><span>{scene.gotoLabel ?? `Rendez-vous au ${scene.goto}`}</span><span className="to">{title(scene.goto)}</span>
              </Link>
            </div>
          )}

          <nav className="reader-nav">
            {prev ? <Link className="btn btn-ghost" href={`${base}/scenes/${prev.id}`}><Chevron />{prev.id}. {prev.title}</Link> : <span />}
            {next ? <Link className="btn btn-ghost" href={`${base}/scenes/${next.id}`}>{next.id}. {next.title}<Chevron dir="right" /></Link> : <span />}
          </nav>
        </div>

        <aside className="reader-side">
          <section className="panel">
            <div className="panel-head"><h2 className="h2">On y arrive depuis</h2></div>
            {a.parents[scene.id]?.length ? (
              <div style={{ padding: 6 }}>
                {a.parents[scene.id].map((p) => (
                  <Link key={p} href={`${base}/scenes/${p}`} className="panel-opt"><span style={{ color: "var(--ink-2)", fontSize: 14 }}>{title(p)}</span><span>{p}</span></Link>
                ))}
              </div>
            ) : <p className="panel-body muted" style={{ margin: 0 }}>Début de l&apos;épisode.</p>}
          </section>
          <section className="panel panel-body small" style={{ display: "grid", gap: 6 }}>
            {scene.duration && <div><b>{fmtTime(scene.duration)}</b> <span className="muted">environ à l&apos;écran</span></div>}
            <div><b>{fmt(a.through[scene.id] ?? 0)}</b> <span className="muted">parcours sur {fmt(a.pathCount)} passent ici</span></div>
            <div><b>{scene.script.filter((l) => "c" in l).length}</b> <span className="muted">répliques</span>, <b>{scene.drawing?.plans?.length ?? 0}</b> <span className="muted">plans</span></div>
          </section>
          {!scene.ending && <Link className="btn btn-red" href={`${base}/jouer?depuis=${scene.id}`}>Jouer à partir d&apos;ici</Link>}
          <Link className="btn" href={`${base}/arbre?scene=${scene.id}`}>Voir dans l&apos;arbre</Link>
        </aside>
      </div>
    </>
  );
}
