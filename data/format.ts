/** Règles de format de la série (le brief). Utilisées pour vérifier chaque épisode. */
export const FORMAT = {
  episodesPerSeason: 5,
  minChoices: 8,
  maxChoices: 13,
};

export const SERIES = {
  title: "Dissonance",
  tagline: "Il n'existe pas de vérité unique",
  rules: [
    `${FORMAT.episodesPerSeason} épisodes par saison.`,
    `Entre ${FORMAT.minChoices} et ${FORMAT.maxChoices} choix à faire dans chaque épisode.`,
    "Une finalité pour chaque épisode : un choix fait dans un épisode n'influe jamais sur les choix d'un autre épisode.",
    "Chaque fin doit avoir une morale.",
    "Lorsque la fin de la série sera actée, tous les épisodes devront avoir un point commun, une sorte de réponse universelle.",
  ],
  /** Version courte des règles, pour l'accueil. */
  short: [
    `${FORMAT.episodesPerSeason} épisodes par saison`,
    `${FORMAT.minChoices} à ${FORMAT.maxChoices} choix par épisode`,
    "Des épisodes indépendants",
    "Une morale par fin",
    "Un point commun à la fin de la série",
  ],
};
