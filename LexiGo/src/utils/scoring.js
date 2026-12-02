export const LEVEL_POINTS = { courant: 1, précis: 2, soutenu: 3, expression: 4 };
export const LEVEL_LABELS = {
  courant: 'Courant',
  précis: 'Précis',
  soutenu: 'Soutenu',
  expression: 'Expression littéraire',
};
export const LEVEL_CLASSES = {
  courant: 'tag-courant',
  précis: 'tag-precis',
  soutenu: 'tag-soutenu',
  expression: 'tag-expression',
};

export function pointsFor(level) {
  return LEVEL_POINTS[level] ?? 0;
}

export function gradeOutOf20(earned, maxPossible) {
  if (maxPossible <= 0) return 0;
  return Math.round((earned / maxPossible) * 20 * 10) / 10;
}
