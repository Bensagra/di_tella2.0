export function clampScore(value: number): number {
  const rounded = Math.round(value);
  return Math.min(100, Math.max(0, rounded));
}
