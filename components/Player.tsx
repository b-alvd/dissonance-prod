"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Chevron from "./Chevron";
import SceneView from "./SceneView";
import { ambiance, ambianceBackground } from "@/lib/ambiance";
import { fmtPlay } from "@/lib/graph";
import { Hum } from "@/lib/hum";
import type { Episode, Scene } from "@/lib/types";

interface Step {
  id: number;
  /** Libellé du choix fait dans cette scène. */
  pick?: string;
}

interface Props {
  ep: Episode;
  from?: number;
  minChoices: number;
  maxChoices: number;
  facts: { scenes: number; endings: number; min: number; max: number; time?: number };
}

export default function Player({ ep, from, minChoices, maxChoices, facts }: Props) {
  const map = useMemo(() => new Map(ep.scenes.map((s) => [s.id, s])), [ep]);
  const startId = from && map.has(from) ? from : ep.start;
  const [started, setStarted] = useState(startId !== ep.start);
  const [steps, setSteps] = useState<Step[]>([{ id: startId }]);
  const [notes, setNotes] = useState(false);
  const [sound, setSound] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const hum = useRef<Hum | null>(null);

  const current = map.get(steps[steps.length - 1].id) as Scene;
  const isChoice = (id: number) => (map.get(id)?.choices.length ?? 0) >= 2;
  const decisions = steps.slice(0, -1).filter((s) => isChoice(s.id)).length;
  const played = steps.every((s) => map.get(s.id)?.duration) ? steps.reduce((n, s) => n + map.get(s.id)!.duration!, 0) : 0;
  const act = ep.acts.find((a) => a.id === current.act);
  const base = `/episode/${ep.slug}`;
  const colors = started ? ambiance(current.drawing?.lumiere) : ["#2b2770"];
  const humOn = !!ep.hum && ep.hum.acts.includes(current.act) && !ep.hum.except?.includes(current.id);

  const go = useCallback((to: number, pick?: string) => {
    setSteps((prev) => {
      const copy = prev.slice();
      copy[copy.length - 1] = { ...copy[copy.length - 1], pick };
      return [...copy, { id: to }];
    });
  }, []);
  const rewind = useCallback((i: number) => setSteps((p) => p.slice(0, i + 1).map((s, j) => (j === i ? { id: s.id } : s))), []);
  const back = useCallback(() => setSteps((p) => (p.length > 1 ? p.slice(0, -1).map((s, j, a) => (j === a.length - 1 ? { id: s.id } : s)) : p)), []);
  const restart = () => { setSteps([{ id: ep.start }]); setStarted(true); setDrawer(false); };
  const random = () => {
    if (current.choices.length) {
      const c = current.choices[Math.floor(Math.random() * current.choices.length)];
      go(c.to, c.label);
    } else if (current.goto != null) go(current.goto);
  };

  useEffect(() => { window.scrollTo({ top: 0 }); }, [steps.length, started]);

  // Son d'ambiance : joue pendant que le temps est figé, s'arrête net ensuite.
  useEffect(() => {
    if (!sound) { hum.current?.set(false); return; }
    hum.current ??= new Hum();
    hum.current.set(started && humOn);
  }, [sound, started, humOn]);
  useEffect(() => () => hum.current?.close(), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (!started) { if (e.key === "Enter") setStarted(true); return; }
      if (e.key === "Escape") return setDrawer(false);
      const n = Number(e.key);
      if (n >= 1 && n <= current.choices.length) go(current.choices[n - 1].to, current.choices[n - 1].label);
      else if (e.key === "Enter" && current.goto != null) go(current.goto);
      else if (e.key === "Backspace") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [started, current, go, back]);

  const inFormat = decisions >= minChoices && decisions <= maxChoices;
  const pathParam = steps.map((s) => s.id).join("-");

  return (
    <div className="pl">
      <div className="amb" aria-hidden><i style={{ background: ambianceBackground(colors) }} /></div>

      <div className="pl-bar">
        <Link href={base} className="btn btn-ghost btn-sm" style={{ gap: 4, paddingLeft: 6 }}><Chevron />{ep.title}</Link>
        {started && (
          <div className="mid">
            <span>Scène {current.id}</span>
            <Ticks count={decisions} max={facts.max} min={minChoices} maxOk={maxChoices} />
            <span>{decisions} choix</span>
          </div>
        )}
        <div className="grow" style={{ display: "flex", gap: 4, marginLeft: started ? 0 : "auto" }}>
          <button className="btn btn-ghost btn-sm tgl" aria-pressed={sound} title={sound ? "Couper le son" : "Activer le son"} onClick={() => setSound((v) => !v)}>Son</button>
          {started && <button className="btn btn-ghost btn-sm tgl" aria-pressed={notes} title={notes ? "Masquer les notes de dessin" : "Afficher les notes de dessin"} onClick={() => setNotes((v) => !v)}>Dessin</button>}
          {started && <button className="btn btn-ghost btn-sm" onClick={() => setDrawer(true)}>Parcours</button>}
        </div>
      </div>

      {!started ? (
        <section className="intro">
          <div className="cut">
            <div className="kicker">Saison {ep.season}, épisode {ep.number}</div>
            <h1>{ep.title}</h1>
            <p className="lead">{ep.logline}</p>
            <div className="tags">
              <span className="tag">{facts.scenes} scènes</span>
              <span className="tag">{facts.endings} fins</span>
              <span className="tag">{facts.min} à {facts.max} choix</span>
              {facts.time && <span className="tag">environ {fmtPlay(facts.time)}</span>}
            </div>
            <button className="btn btn-red" onClick={() => setStarted(true)} autoFocus>Commencer</button>
          </div>
        </section>
      ) : (
        <div className="pl-page">
          <div key={`${current.id}-${steps.length}`} className="cut">
            {current.drawing?.lumiere && (
              <div className="light">
                {colors.map((c) => <i key={c} style={{ background: c }} />)}
                {current.drawing.lumiere}
              </div>
            )}
            <SceneView scene={current} actLabel={act?.title} showDrawing={notes} drawingOpen showEnding={false} />

            {current.choices.length > 0 && (
              <div className="opts">
                {current.choices.map((c, i) => (
                  <button key={c.label + c.to} className="opt" onClick={() => go(c.to, c.label)}>
                    <span className="i">{i + 1}</span><span>{c.label}</span><span className="to">{c.to}</span>
                  </button>
                ))}
              </div>
            )}

            {current.goto != null && (
              <div className="opts">
                <button className="opt" onClick={() => go(current.goto!, current.gotoLabel)}>
                  <span className="i">↵</span><span>{current.gotoLabel ?? "Continuer"}</span><span className="to">{current.goto}</span>
                </button>
              </div>
            )}

            {current.ending && (
              <section className="fin">
                <div className="small red">Fin {current.id}</div>
                <h2>{current.title}</h2>
                <p className="sum">{current.ending.summary}</p>
                <p className="morale">{current.ending.morale}</p>
                <div className="trail" aria-label="Ton parcours">
                  {steps.map((s, i) => (
                    <span key={i} className={i === steps.length - 1 ? "e" : isChoice(s.id) ? "d" : undefined} title={map.get(s.id)?.title}>{s.id}</span>
                  ))}
                </div>
                <p className="stats-line">
                  {decisions} choix, {steps.length} scènes{played > 0 && <>, environ {fmtPlay(played)}</>}.{" "}
                  {startId === ep.start && (inFormat
                    ? <span className="muted">Dans la fourchette.</span>
                    : <span className="muted">Hors fourchette ({minChoices} à {maxChoices} choix).</span>)}
                </p>
                <div className="btns">
                  <button className="btn btn-red" onClick={restart}>Recommencer</button>
                  <button className="btn" onClick={back}>Revenir au dernier choix</button>
                  <Link className="btn" href={`${base}/arbre?chemin=${pathParam}`}>Voir dans l&apos;arbre</Link>
                </div>
              </section>
            )}
          </div>
        </div>
      )}

      {drawer && (
        <>
          <div className="drawer-veil" onClick={() => setDrawer(false)} />
          <aside className="drawer" aria-label="Parcours">
            <div className="drawer-head">
              <span className="h2">Parcours</span>
              <button className="dialog-x" onClick={() => setDrawer(false)} aria-label="Fermer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>
            <div className="drawer-body">
              <ol className="hist-list">
                {steps.map((s, i) => (
                  <li key={i}>
                    <button onClick={() => { rewind(i); setDrawer(false); }} disabled={i === steps.length - 1}>
                      <span className="n">{s.id}</span>
                      <span>{map.get(s.id)?.title}</span>
                      {s.pick && <span className="pick">{s.pick}</span>}
                    </button>
                  </li>
                ))}
              </ol>
            </div>
            <div className="drawer-foot">
              <button className="btn btn-sm" onClick={back} disabled={steps.length < 2}>Revenir</button>
              <button className="btn btn-sm" onClick={random} disabled={!!current.ending}>Au hasard</button>
              <button className="btn btn-sm" onClick={restart}>Recommencer</button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}

/** Une marque par choix possible ; la zone autorisée par le format est teintée. */
function Ticks({ count, max, min, maxOk }: { count: number; max: number; min: number; maxOk: number }) {
  return (
    <span className="ticks" aria-hidden>
      {Array.from({ length: max }, (_, i) => {
        const n = i + 1;
        const band = n >= min && n <= maxOk;
        return <i key={i} className={`${n <= count ? "on" : ""}${band ? " band" : ""}`} />;
      })}
    </span>
  );
}
