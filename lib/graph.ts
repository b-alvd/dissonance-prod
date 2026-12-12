import type { Episode, Scene } from "./types";
import { FORMAT } from "@/data/format";

export function sceneMap(ep: Episode): Map<number, Scene> {
  return new Map(ep.scenes.map((s) => [s.id, s]));
}

/** Toutes les sorties d'une scène (choix + renvoi automatique). */
export function targets(s: Scene): number[] {
  const t = s.choices.map((c) => c.to);
  if (s.goto != null) t.push(s.goto);
  return t;
}

export const isDecision = (s: Scene) => s.choices.length >= 2;
export const isEnding = (s: Scene) => !!s.ending;

export interface EndingStat {
  id: number;
  paths: number;
  minChoices: number;
  maxChoices: number;
  shortest: number[];
}

export interface Analysis {
  pathCount: number;
  minChoices: number;
  maxChoices: number;
  avgChoices: number;
  /** Nombre de chemins hors de la fourchette du format. */
  outOfFormat: number;
  belowFormat: number;
  /** Le format se juge sur la moyenne : quelques parcours hors fourchette sont acceptés. */
  inFormat: boolean;
  aboveFormat: number;
  sceneCount: number;
  endingCount: number;
  decisionScenes: number;
  choiceCount: number;
  endings: EndingStat[];
  /** Nombre de chemins passant par chaque scène. */
  through: Record<number, number>;
  parents: Record<number, number[]>;
  issues: string[];
  /** Histogramme : nombre de choix → nombre de chemins. */
  histogram: Record<number, number>;
}

const cache = new Map<string, Analysis>();

export function analyze(ep: Episode): Analysis {
  const hit = cache.get(ep.slug);
  if (hit) return hit;

  const map = sceneMap(ep);
  const issues: string[] = [];
  const parents: Record<number, number[]> = {};
  for (const s of ep.scenes) parents[s.id] = parents[s.id] ?? [];
  for (const s of ep.scenes) {
    for (const t of targets(s)) {
      if (!map.has(t)) issues.push(`La scène ${s.id} renvoie vers ${t}, qui n'existe pas.`);
      else if (!parents[t].includes(s.id)) parents[t].push(s.id);
    }
    if (!isEnding(s) && targets(s).length === 0) issues.push(`La scène ${s.id} n'a ni choix ni fin (cul-de-sac).`);
    if (s.ending && !s.ending.morale?.trim()) issues.push(`La fin ${s.id} (« ${s.title} ») n'a pas de morale.`);
  }

  const through: Record<number, number> = {};
  const histogram: Record<number, number> = {};
  const endings = new Map<number, EndingStat>();
  let pathCount = 0, total = 0, min = Infinity, max = 0, outOfFormat = 0, below = 0, above = 0;
  let cycleReported = false;

  const stack: number[] = [];
  const onStack = new Set<number>();
  const walk = (id: number, decisions: number) => {
    const s = map.get(id);
    if (!s) return;
    if (onStack.has(id)) {
      if (!cycleReported) issues.push(`Boucle détectée autour de la scène ${id}.`);
      cycleReported = true;
      return;
    }
    stack.push(id);
    onStack.add(id);
    const d = decisions + (isDecision(s) ? 1 : 0);
    const out = targets(s).filter((t) => map.has(t));
    if (out.length === 0) {
      pathCount++;
      total += d;
      min = Math.min(min, d);
      max = Math.max(max, d);
      histogram[d] = (histogram[d] ?? 0) + 1;
      if (d < FORMAT.minChoices) below++;
      if (d > FORMAT.maxChoices) above++;
      if (d < FORMAT.minChoices || d > FORMAT.maxChoices) outOfFormat++;
      for (const p of stack) through[p] = (through[p] ?? 0) + 1;
      const e = endings.get(id) ?? { id, paths: 0, minChoices: Infinity, maxChoices: 0, shortest: [] };
      e.paths++;
      if (d < e.minChoices) { e.minChoices = d; e.shortest = [...stack]; }
      e.maxChoices = Math.max(e.maxChoices, d);
      endings.set(id, e);
    } else {
      for (const t of out) walk(t, d);
    }
    stack.pop();
    onStack.delete(id);
  };
  walk(ep.start, 0);

  for (const s of ep.scenes) {
    if (!through[s.id]) issues.push(`La scène ${s.id} (« ${s.title} ») n'est jamais atteinte.`);
  }

  const endingScenes = ep.scenes.filter(isEnding);
  const result: Analysis = {
    pathCount,
    minChoices: pathCount ? min : 0,
    maxChoices: max,
    avgChoices: pathCount ? total / pathCount : 0,
    outOfFormat,
    belowFormat: below,
    inFormat: pathCount > 0 && total / pathCount >= FORMAT.minChoices && total / pathCount <= FORMAT.maxChoices,
    aboveFormat: above,
    sceneCount: ep.scenes.length,
    endingCount: endingScenes.length,
    decisionScenes: ep.scenes.filter(isDecision).length,
    choiceCount: ep.scenes.reduce((n, s) => n + s.choices.length, 0),
    endings: endingScenes.map(
      (s) => endings.get(s.id) ?? { id: s.id, paths: 0, minChoices: 0, maxChoices: 0, shortest: [] },
    ),
    through,
    parents,
    issues,
    histogram,
  };
  cache.set(ep.slug, result);
  return result;
}

/** Couleur d'accent par acte (indices dans l'ordre de Episode.acts). */
export const ACT_TONES = ["#ffffff", "#8e97a8", "#e50914", "#666666", "#ff1a25"];

export function actTone(ep: Episode, actId: string): string {
  const i = ep.acts.findIndex((a) => a.id === actId);
  return ACT_TONES[i % ACT_TONES.length] ?? ACT_TONES[0];
}

export const fmt = (n: number, digits = 0) =>
  n.toLocaleString("fr-FR", { maximumFractionDigits: digits, minimumFractionDigits: digits });
