/**
 * Traduit la ligne « Lumière » des notes de dessin en couleurs d'ambiance
 * pour la simulation (fond lumineux qui change selon la scène).
 */
const RULES: [RegExp, string][] = [
  [/kairos/i, "#1d4fb0"],
  [/gyrophare/i, "#1a3a8a"],
  [/orange|feu|lampadaire/i, "#8a3a0c"],
  [/vert/i, "#0f5a3c"],
  [/ambre/i, "#6a4a0e"],
  [/rouge|alarme/i, "#7a1219"],
  [/no[eë]l/i, "#7a3a10"],
  [/chaud/i, "#5e3a16"],
  [/blanche|crue/i, "#3c3c44"],
  [/gris|n[ée]on|jour|naturelle/i, "#33363c"],
  [/bleu/i, "#2b2770"],
];

export function ambiance(lumiere?: string): string[] {
  if (!lumiere) return ["#1c1c22"];
  const found: { i: number; c: string }[] = [];
  for (const [re, c] of RULES) {
    const m = lumiere.match(re);
    if (m && m.index != null && !found.some((f) => f.c === c)) found.push({ i: m.index, c });
  }
  if (!found.length) return ["#1c1c22"];
  return found.sort((a, b) => a.i - b.i).slice(0, 3).map((f) => f.c);
}

/** Positions des halos, dans l'ordre des couleurs. */
const SPOTS = ["50% 30%", "15% 85%", "88% 70%"];

export function ambianceBackground(colors: string[]): string {
  return colors
    .map((c, i) => `radial-gradient(ellipse 55% 50% at ${SPOTS[i]}, ${c}${i === 0 ? "aa" : "88"} 0%, transparent 70%)`)
    .join(", ");
}
