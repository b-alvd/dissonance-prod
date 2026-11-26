import type { Episode, Season } from "@/lib/types";
import vol0000 from "./episodes/vol-0000";

export { FORMAT, SERIES } from "./format";

/** Tous les épisodes écrits. Pour en ajouter un : créer data/episodes/<slug>.ts et l'ajouter ici. */
export const EPISODES: Episode[] = [vol0000];

export const SEASONS: Season[] = [
  {
    number: 1,
    slots: [
      { number: 1, title: "Vol 0000", status: "écrit", slug: "vol-0000" },
      { number: 2, status: "à écrire" },
      { number: 3, status: "à écrire" },
      { number: 4, status: "à écrire" },
      { number: 5, status: "à écrire" },
    ],
  },
];

export function getEpisode(slug: string): Episode | undefined {
  return EPISODES.find((e) => e.slug === slug);
}
