// Points for a match: 100, plus 50 extra for each match in a row (combo)
export function matchPoints(combo: number): number {
  return 100 + 50 * Math.max(0, combo - 1);
}

// Points lost for a wrong pair
export const MISMATCH_PENALTY = 10;

// Bonus at the end for finishing quickly: 5 points per second under the target time
export function timeBonus(seconds: number, pairs: number): number {
  const targetSeconds = pairs * 10;
  return Math.max(0, targetSeconds - seconds) * 5;
}

// 1 to 3 stars, based on how few moves you needed (the perfect game is `pairs` moves)
export function starsFor(moves: number, pairs: number): 1 | 2 | 3 {
  if (moves <= Math.ceil(pairs * 1.5)) return 3;
  if (moves <= Math.ceil(pairs * 2.25)) return 2;
  return 1;
}

// Percentage of moves that found a pair
export function accuracy(moves: number, pairs: number): number {
  if (moves === 0) return 0;
  return Math.round((pairs / moves) * 100);
}
