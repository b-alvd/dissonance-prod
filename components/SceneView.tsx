import type { Line, Scene } from "@/lib/types";

/** Les lignes d'écran de Kairos (« ACTIVATION AUTOMATIQUE… ») sont tout en capitales. */
const isScreenText = (p: string) => /^« [^a-z«»]+ »$/.test(p);

function ScriptLine({ line }: { line: Line }) {
  if ("p" in line) return <p className="narr">{line.p}</p>;
  if ("a" in line) return <p className="act-line">{line.a}</p>;
  const off = line.d?.startsWith("off");
  return (
    <div className={`ln${off ? " off" : ""}`}>
      <div className="who">
        {line.c}
        {line.d && <span className="dir">({line.d})</span>}
      </div>
      <div className="txt">{line.t}</div>
    </div>
  );
}

export function DrawingNotes({ scene, open }: { scene: Scene; open?: boolean }) {
  const d = scene.drawing;
  if (!d) return null;
  return (
    <details className="drawing" open={open}>
      <summary>Pour le dessin</summary>
      <dl>
        {d.decor && <><dt>Décor</dt><dd>{d.decor}</dd></>}
        {d.personnages && <><dt>Personnages</dt><dd>{d.personnages}</dd></>}
        {d.lumiere && <><dt>Lumière</dt><dd>{d.lumiere}</dd></>}
        {d.plans && d.plans.length > 0 && (
          <><dt>Plans</dt><dd><ol>{d.plans.map((p, i) => <li key={i}>{p}</li>)}</ol></dd></>
        )}
        {d.note && <><dt>Note</dt><dd>{d.note}</dd></>}
      </dl>
    </details>
  );
}

export default function SceneView({
  scene,
  actLabel,
  showDrawing = true,
  drawingOpen = false,
  showEnding = true,
}: {
  scene: Scene;
  actLabel?: string;
  showDrawing?: boolean;
  drawingOpen?: boolean;
  showEnding?: boolean;
}) {
  return (
    <article>
      <header className="scene-head">
        <span className="scene-n">{scene.id}</span>
        <span className="scene-t">{scene.title}</span>
        {actLabel && <span className="scene-act">{actLabel}</span>}
      </header>
      <div className="body">
        {scene.body.map((p, i) => (
          <p key={i} className={isScreenText(p) ? "screen" : undefined}>{p}</p>
        ))}
      </div>
      {scene.script.length > 0 && (
        <div className="script">{scene.script.map((l, i) => <ScriptLine key={i} line={l} />)}</div>
      )}
      {showEnding && scene.ending && (
        <div className="finale-block">
          <p className="serif muted" style={{ fontStyle: "italic", margin: "0 0 14px" }}>{scene.ending.summary}</p>
          <div className="small red">Morale</div>
          <p className="morale">{scene.ending.morale}</p>
        </div>
      )}
      {showDrawing && <DrawingNotes scene={scene} open={drawingOpen} />}
    </article>
  );
}
