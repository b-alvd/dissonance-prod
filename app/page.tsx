import Image from "next/image";
import Link from "next/link";
import { SEASONS, SERIES, getEpisode } from "@/data/series";
import { analyze, fmt } from "@/lib/graph";

export default function Home() {
  const season = SEASONS[0];

  return (
    <div className="home">
      <section className="panel home-hero">
        <Image src="/logo-titre.png" alt="Dissonance" width={2400} height={800} priority />
        <p className="tag-line">« {SERIES.tagline} »</p>
      </section>

      <section className="home-season">
        <div className="home-season-head">
          <h2 className="h2">Saison {season.number}</h2>
        </div>
        <div className="eps">
          {season.slots.map((slot) => {
            const ep = slot.slug ? getEpisode(slot.slug) : undefined;
            const num = String(slot.number).padStart(2, "0");
            if (!ep) {
              return (
                <div key={slot.number} className="panel epc epc-empty">
                  <div className="epc-top"><span className="epc-num">{num}</span></div>
                  <div className="epc-body"><span>À écrire</span></div>
                </div>
              );
            }
            const a = analyze(ep);
            const base = `/episode/${ep.slug}`;
            const ok = a.outOfFormat === 0;
            return (
              <article key={slot.number} className="panel epc epc-live">
                <div className="epc-top">
                  <span className="epc-num">{num}</span>
                  <span className={`tag${ok ? "" : " tag-warn"}`}>{a.minChoices} à {a.maxChoices} choix</span>
                </div>
                <div className="epc-body">
                  <h3>{ep.title}</h3>
                  <p>{ep.logline}</p>
                  <div className="label" style={{ marginTop: 6 }}>Les fins</div>
                  <ul className="epc-ends">
                    {ep.scenes.filter((s) => s.ending).map((s) => (
                      <li key={s.id}><span>{s.id}</span>{s.title}</li>
                    ))}
                  </ul>
                  <div className="tags">
                    <span className="tag">{a.sceneCount} scènes</span>
                    <span className="tag">{a.endingCount} fins</span>
                    <span className="tag">{fmt(a.pathCount)} parcours</span>
                  </div>
                </div>
                <div className="epc-foot">
                  <Link href={`${base}/jouer`} className="btn btn-red btn-sm">Jouer</Link>
                  <Link href={base} className="btn btn-sm">Ouvrir</Link>
                  <Link href={`${base}/arbre`} className="btn btn-ghost btn-sm">Arbre</Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="panel">
        <ol className="home-rules" style={{ margin: 0, padding: 0 }}>
          {SERIES.rules.map((r, i) => (
            <li key={i}><b>{i + 1}</b><span>{r}</span></li>
          ))}
        </ol>
      </section>
    </div>
  );
}
