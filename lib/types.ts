/**
 * Modèle de données de la série.
 * Un épisode = un graphe de scènes numérotées (livre dont vous êtes le héros).
 */

/** Une ligne de script : une réplique (c = personnage, d = indication, t = texte) une action (a) ou un paragraphe de récit entre deux répliques (p). */
export type Line = { c: string; d?: string; t: string } | { a: string } | { p: string };

export interface DrawingNotes {
  decor?: string;
  personnages?: string;
  lumiere?: string;
  plans?: string[];
  /** Remarque de mise en scène, sous les plans. */
  note?: string;
}

export interface Choice {
  label: string;
  to: number;
}

export interface Ending {
  /** Ce qui s'est passé, en une ligne. */
  summary: string;
  morale: string;
}

export interface Scene {
  id: number;
  title: string;
  /** id de l'acte (voir Episode.acts). */
  act: string;
  /** Durée estimée à l’écran, en secondes. */
  duration?: number;
  /** Paragraphes narratifs. */
  body: string[];
  script: Line[];
  drawing?: DrawingNotes;
  /** Choix proposés au spectateur (2 ou plus = un vrai choix). */
  choices: Choice[];
  /** Renvoi automatique (« Rendez-vous au … »), sans choix. */
  goto?: number;
  /** Libellé du renvoi (« Embarquer »), si l’épisode en donne un. */
  gotoLabel?: string;
  /** Présent uniquement sur les scènes de fin. */
  ending?: Ending;
}

export interface Act {
  id: string;
  label: string;
  title: string;
}

export interface Character {
  name: string;
  age?: string;
  role: string;
  look?: string;
  acting?: string;
}

export interface NoteSection {
  title: string;
  items: { term?: string; text: string }[];
}

export type EpisodeStatus = "écrit" | "en écriture" | "à écrire";

export interface Episode {
  slug: string;
  season: number;
  number: number;
  title: string;
  logline: string;
  status: EpisodeStatus;
  date?: string;
  summary: string[];
  /** Image / élément commun à toutes les fins de l'épisode. */
  commonEnding?: string;
  sections: NoteSection[];
  characters: Character[];
  visualNotes: NoteSection[];
  actingIntro?: string;
  readingNotes?: string[];
  acts: Act[];
  scenes: Scene[];
  /** Son d'ambiance de la simulation : actes où il joue, scènes où il s'arrête. */
  hum?: { acts: string[]; except?: number[] };
  start: number;
}

export interface EpisodeSlot {
  number: number;
  title?: string;
  status: EpisodeStatus;
  slug?: string;
}

export interface Season {
  number: number;
  title?: string;
  slots: EpisodeSlot[];
}
