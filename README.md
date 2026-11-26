# Dissonance — site de l'équipe

Répertoire des saisons et épisodes, simulateur, arbres à choix et fiches de scènes.

## Lancer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # vérifie les types et génère le site
```

## Pages

- `/` : écran titre plein écran, avec les épisodes de la saison et la fenêtre « Le format ».
- `/episode/<slug>` : vue d'ensemble (chiffres, conformité au format, fins, structure).
- `/episode/<slug>/resume`, `/personnages`, `/direction` : résumé et univers, personnages, direction artistique.
- `/episode/<slug>/jouer` : simuler l'épisode (`?depuis=12` pour commencer à une scène).
- `/episode/<slug>/arbre` : l'arbre à choix interactif (`?chemin=1-2-4-7` surligne un parcours, `?scene=20` sélectionne une scène).
- `/episode/<slug>/scenes` et `/scenes/<n>` : la liste des scènes et chaque scène en entier.

## Ajouter un épisode

1. Copier `data/episodes/vol-0000.ts` vers `data/episodes/<slug>.ts` et le remplir (modèle dans `lib/types.ts`).
   - `choices` : les choix proposés (2 ou plus = un vrai choix compté).
   - `goto` : un « Rendez-vous au … » sans choix.
   - `ending` : uniquement sur les scènes de fin.
2. L'importer dans `data/series.ts` (liste `EPISODES`) et renseigner son `slug` dans la case de la saison (`SEASONS`).

Les chiffres (nombre de parcours, choix min/max, scènes orphelines, renvois cassés, respect de la fourchette de 8 à 13 choix) sont calculés automatiquement dans `lib/graph.ts`.
