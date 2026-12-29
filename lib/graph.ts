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
  /** Durée de la partie la plus courte et la plus longue vers cette fin, en secondes. */
  minTime: number;
  maxTime: number;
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
  /** Durée d’une partie, en secondes (absente si une scène n’a pas de durée). */
  playTime?: { min: number; max: number; avg: number; all: number };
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

// Par épisode chargé (et non par nom) : si le contenu change, l’analyse est refaite.
const cache = new WeakMap<Episode, Analysis>();

export function analyze(ep: Episode): Analysis {
  const hit = cache.get(ep);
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
  let time = 0, timeMin = Infinity, timeMax = 0;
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
    time += s.duration ?? 0;
    const d = decisions + (isDecision(s) ? 1 : 0);
    const out = targets(s).filter((t) => map.has(t));
    if (out.length === 0) {
      pathCount++;
      total += d;
      timeMin = Math.min(timeMin, time);
      timeMax = Math.max(timeMax, time);
      min = Math.min(min, d);
      max = Math.max(max, d);
      histogram[d] = (histogram[d] ?? 0) + 1;
      if (d < FORMAT.minChoices) below++;
      if (d > FORMAT.maxChoices) above++;
      if (d < FORMAT.minChoices || d > FORMAT.maxChoices) outOfFormat++;
      for (const p of stack) through[p] = (through[p] ?? 0) + 1;
      const e = endings.get(id) ?? { id, paths: 0, minChoices: Infinity, maxChoices: 0, shortest: [], minTime: Infinity, maxTime: 0 };
      e.paths++;
      e.minTime = Math.min(e.minTime, time);
      e.maxTime = Math.max(e.maxTime, time);
      if (d < e.minChoices) { e.minChoices = d; e.shortest = [...stack]; }
      e.maxChoices = Math.max(e.maxChoices, d);
      endings.set(id, e);
    } else {
      for (const t of out) walk(t, d);
    }
    time -= s.duration ?? 0;
    stack.pop();
    onStack.delete(id);
  };
  walk(ep.start, 0);

  // Durée moyenne d’une partie où chaque choix est fait au hasard (même calcul que le dossier).
  const averageTime = (id: number): number => {
    const s = map.get(id)!;
    const out = targets(s).filter((t) => map.has(t));
    return (s.duration ?? 0) + (out.length ? out.reduce((n, t) => n + averageTime(t), 0) / out.length : 0);
  };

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
    playTime: pathCount && !cycleReported && ep.scenes.every((s) => s.duration) ? { min: timeMin, max: timeMax, avg: averageTime(ep.start), all: ep.scenes.reduce((n, s) => n + (s.duration ?? 0), 0) } : undefined,
    endingCount: endingScenes.length,
    decisionScenes: ep.scenes.filter(isDecision).length,
    choiceCount: ep.scenes.reduce((n, s) => n + s.choices.length, 0),
    endings: endingScenes.map(
      (s) => endings.get(s.id) ?? { id: s.id, paths: 0, minChoices: 0, maxChoices: 0, shortest: [], minTime: 0, maxTime: 0 },
    ),
    through,
    parents,
    issues,
    histogram,
  };
  cache.set(ep, result);
  return result;
}

/** Couleur d'accent par acte (indices dans l'ordre de Episode.acts). */
export const ACT_TONES = ["#ffffff", "#8e97a8", "#e50914", "#666666", "#ff1a25"];

export function actTone(ep: Episode, actId: string): string {
  const i = ep.acts.findIndex((a) => a.id === actId);
  return ACT_TONES[i % ACT_TONES.length] ?? ACT_TONES[0];
}

/** 145 → « 2 min 25 », 40 → « 40 s ». */
export const fmtTime = (s: number) =>
  s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${String(s % 60).padStart(2, "0")}` : ""}`;

/** Durée d’une partie : une estimation, donc arrondie à la demi-minute. */
export const fmtPlay = (s: number) => fmtTime(Math.round(s / 30) * 30);

export const fmt = (n: number, digits = 0) =>
  n.toLocaleString("fr-FR", { maximumFractionDigits: digits, minimumFractionDigits: digits });
