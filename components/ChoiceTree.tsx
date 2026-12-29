"use client";

import "@xyflow/react/dist/style.css";
import Link from "next/link";
import dagre from "@dagrejs/dagre";
import { useMemo, useState } from "react";
import {
  Background,
  Controls,
  Handle,
  MarkerType,
  MiniMap,
  Position,
  ReactFlow,
  type Edge,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import type { Episode, Scene } from "@/lib/types";
import { fmtTime } from "@/lib/graph";
import Arrow from "./Arrow";

const W = 172;
const H = 52;

type SceneNodeData = { scene: Scene; tone: string; cls: string; through: number };

function SceneNode({ data }: NodeProps<Node<SceneNodeData>>) {
  const s = data.scene;
  return (
    <div className={`snode ${data.cls}`} style={{ ["--tone" as string]: data.tone }}>
      <Handle type="target" position={Position.Top} />
      <span className="n">{s.id}</span>
      {s.title}
      <span className="meta">
        {s.ending ? "Fin" : s.choices.length >= 2 ? `${s.choices.length} choix` : "Suite"} · {data.through} parcours
      </span>
      <Handle type="source" position={Position.Bottom} />
    </div>
  );
}
const nodeTypes = { scene: SceneNode };

function out(s: Scene) {
  const t = s.choices.map((c) => ({ to: c.to, label: c.label, auto: false }));
  if (s.goto != null) t.push({ to: s.goto, label: s.gotoLabel ?? "Rendez-vous", auto: true });
  return t;
}

export default function ChoiceTree({
  ep,
  tones,
  through,
  pathCount,
  initialPath,
  initialScene,
}: {
  ep: Episode;
  tones: Record<string, string>;
  through: Record<number, number>;
  pathCount: number;
  initialPath: number[];
  initialScene?: number;
}) {
  const [selected, setSelected] = useState<number | undefined>(initialScene);
  const [path, setPath] = useState<number[]>(initialPath);
  const [labels, setLabels] = useState(false);
  const base = `/episode/${ep.slug}`;
  const map = useMemo(() => new Map(ep.scenes.map((s) => [s.id, s])), [ep]);

  // Mise en page (calculée une fois).
  const positions = useMemo(() => {
    const g = new dagre.graphlib.Graph();
    g.setGraph({ rankdir: "TB", nodesep: 28, ranksep: 64, marginx: 20, marginy: 20 });
    g.setDefaultEdgeLabel(() => ({}));
    ep.scenes.forEach((s) => g.setNode(String(s.id), { width: W, height: H }));
    ep.scenes.forEach((s) => out(s).forEach((t) => g.setEdge(String(s.id), String(t.to))));
    dagre.layout(g);
    const pos: Record<number, { x: number; y: number }> = {};
    ep.scenes.forEach((s) => {
      const n = g.node(String(s.id));
      pos[s.id] = { x: n.x - W / 2, y: n.y - H / 2 };
    });
    return pos;
  }, [ep]);

  // Ancêtres + descendants de la scène sélectionnée.
  const cone = useMemo(() => {
    if (selected == null) return null;
    const parents = new Map<number, number[]>();
    ep.scenes.forEach((s) => out(s).forEach((t) => parents.set(t.to, [...(parents.get(t.to) ?? []), s.id])));
    const set = new Set<number>([selected]);
    const up = [selected], down = [selected];
    while (up.length) for (const p of parents.get(up.pop()!) ?? []) if (!set.has(p)) { set.add(p); up.push(p); }
    const seen = new Set<number>([selected]);
    while (down.length) for (const t of out(map.get(down.pop()!)!)) if (!seen.has(t.to)) { seen.add(t.to); set.add(t.to); down.push(t.to); }
    return set;
  }, [selected, ep, map]);

  const pathEdges = useMemo(() => new Set(path.slice(1).map((id, i) => `${path[i]}>${id}`)), [path]);
  const pathNodes = useMemo(() => new Set(path), [path]);

  const nodes: Node<SceneNodeData>[] = ep.scenes.map((s) => {
    const cls = [
      s.ending ? "ending" : "",
      s.id === ep.start ? "start" : "",
      s.id === selected ? "selected" : "",
      pathNodes.has(s.id) ? "onpath" : "",
      (path.length && !pathNodes.has(s.id)) || (cone && !cone.has(s.id)) ? "dim" : "",
    ].join(" ");
    return {
      id: String(s.id),
      type: "scene",
      position: positions[s.id],
      data: { scene: s, tone: tones[s.act] ?? "#888", cls, through: through[s.id] ?? 0 },
      draggable: false,
    };
  });

  const edges: Edge[] = ep.scenes.flatMap((s) =>
    out(s).map((t) => {
      const key = `${s.id}>${t.to}`;
      const onPath = pathEdges.has(key);
      const touchSel = selected != null && (s.id === selected || t.to === selected);
      const inCone = !cone || (cone.has(s.id) && cone.has(t.to));
      const dim = (path.length > 0 && !onPath) || !inCone;
      const color = onPath ? "#e50914" : touchSel ? "#ffffff" : "#4a4a4a";
      return {
        id: key + t.label,
        source: String(s.id),
        target: String(t.to),
        label: labels || touchSel ? t.label : undefined,
        animated: onPath,
        style: { stroke: color, strokeWidth: onPath || touchSel ? 2 : 1.2, opacity: dim ? 0.15 : 1, strokeDasharray: t.auto ? "5 4" : undefined },
        markerEnd: { type: MarkerType.ArrowClosed, color, width: 16, height: 16 },
        zIndex: onPath || touchSel ? 10 : 0,
      };
    }),
  );

  const sel = selected != null ? map.get(selected) : undefined;
  const parentsOf = (id: number) => ep.scenes.filter((s) => out(s).some((t) => t.to === id));
  const pathDecisions = path.slice(0, -1).filter((id) => (map.get(id)?.choices.length ?? 0) >= 2).length;

  return (
    <div className="panel tree">
      <div className="tree-canvas">
        <div className="tree-tools">
          <div className="legend">
            {ep.acts.map((a) => (
              <span key={a.id}><i style={{ background: tones[a.id] }} />{a.title}</span>
            ))}
            <span><i style={{ background: "none", borderTop: "1px dashed var(--ink-3)" }} />Renvoi</span>
          </div>
          <label className="check">
            <input type="checkbox" checked={labels} onChange={(e) => setLabels(e.target.checked)} /> Libellés des choix
          </label>
        </div>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.08 }}
          minZoom={0.15}
          maxZoom={2}
          nodesConnectable={false}
          onNodeClick={(_, n) => setSelected(Number(n.id))}
          onPaneClick={() => setSelected(undefined)}
          proOptions={{ hideAttribution: true }}
          colorMode="dark"
        >
          <Background color="#1a1a1a" gap={24} size={1} />
          <Controls showInteractive={false} position="bottom-left" />
          <MiniMap pannable zoomable nodeColor={(n) => ((n.data as SceneNodeData).scene.ending ? "#e50914" : "#2c2c2c")} maskColor="rgba(0,0,0,.65)" />
        </ReactFlow>
      </div>

      <div className="tree-panel">
        {path.length > 0 && (
          <div className="panel-path">
            <span className="label red">Parcours affiché</span>
            <p>{path.length} scènes, {pathDecisions} choix</p>
            <p className="muted" style={{ fontSize: 12.5 }}>{path.map((id, i) => <span key={i} className="path-step">{i > 0 && <Arrow size={10} />}{id}</span>)}</p>
            <button className="btn btn-sm" onClick={() => setPath([])}>Effacer</button>
          </div>
        )}

        {sel ? (
          <>
            <span className="label">{ep.acts.find((a) => a.id === sel.act)?.title}</span>
            <div style={{ display: "flex", alignItems: "baseline", gap: 12, margin: "6px 0 14px" }}>
              <span className="scene-n" style={{ fontSize: 40 }}>{sel.id}</span>
              <span className="scene-t" style={{ fontSize: 21 }}>{sel.title}</span>
            </div>
            <p className="serif muted" style={{ margin: "0 0 14px", lineHeight: 1.6 }}>
              {sel.ending ? sel.ending.summary : (sel.body[0] ?? ("c" in (sel.script[0] ?? {}) ? (sel.script[0] as { t: string }).t : ""))}
            </p>
            {sel.ending && <p className="morale" style={{ fontSize: 17 }}>{sel.ending.morale}</p>}
            <p className="muted" style={{ fontSize: 13 }}>
              {sel.duration && <>{fmtTime(sel.duration)} environ.<br /></>}
              {through[sel.id] ?? 0} parcours sur {pathCount} passent ici ({Math.round(((through[sel.id] ?? 0) / pathCount) * 100)} %).
            </p>

            {out(sel).length > 0 && (
              <div style={{ marginTop: 22 }}>
                <span className="label">Mène à</span>
                <div style={{ marginTop: 6 }}>
                  {out(sel).map((t) => (
                    <button key={t.label} className="panel-opt" onClick={() => setSelected(t.to)}>
                      {t.label}<span>{t.to}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {parentsOf(sel.id).length > 0 && (
              <div style={{ marginTop: 22 }}>
                <span className="label">On y arrive depuis</span>
                <div style={{ marginTop: 6 }}>
                  {parentsOf(sel.id).map((p) => (
                    <button key={p.id} className="panel-opt" onClick={() => setSelected(p.id)}>
                      {p.title}<span>{p.id}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
            <div style={{ display: "grid", gap: 10, marginTop: 26 }}>
              {!sel.ending && <Link className="btn btn-red" href={`${base}/jouer?depuis=${sel.id}`}>Jouer à partir d&apos;ici</Link>}
              <Link className="btn" href={`${base}/scenes/${sel.id}`}>Lire la scène</Link>
            </div>
          </>
        ) : (
          <div className="muted">
            <p className="serif" style={{ color: "var(--ink)", fontSize: 17, marginTop: 0 }}>
              {ep.scenes.length} scènes, {ep.scenes.reduce((n, s) => n + out(s).length, 0)} liens.
            </p>
            <p>Clique sur une scène pour voir ses choix.</p>
          </div>
        )}
      </div>
    </div>
  );
}
