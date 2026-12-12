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
    `En moyenne, entre ${FORMAT.minChoices} et ${FORMAT.maxChoices} choix à faire dans chaque épisode. Quelques parcours peuvent en avoir un peu moins ou un peu plus.`,
    "Une finalité pour chaque épisode : un choix fait dans un épisode n'influe jamais sur les choix d'un autre épisode.",
    "Chaque fin doit avoir une morale.",
    "Lorsque la fin de la série sera actée, tous les épisodes devront avoir un point commun, une sorte de réponse universelle.",
  ],
};
