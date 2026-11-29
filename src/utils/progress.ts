import AsyncStorage from "@react-native-async-storage/async-storage";
import { achievements, type GameResult, type Stats } from "../data/achievements";
import type { LevelId } from "../data/levels";

// The best game for one level
export type LevelBest = {
  score: number;
  moves: number;
  seconds: number;
  stars: 1 | 2 | 3;
};

// Everything the game remembers on the phone
export type Progress = {
  best: Partial<Record<LevelId, LevelBest>>;
  stats: Stats;
  unlocked: string[]; // ids of earned achievements
};

const PROGRESS_KEY = "memory-match:progress-v2";

export const emptyProgress: Progress = {
  best: {},
  stats: { gamesWon: 0, bestCombo: 0, levelsWon: [] },
  unlocked: [],
};

// Read saved progress (or a fresh start if nothing is saved / data is broken)
export async function loadProgress(): Promise<Progress> {
  try {
    const saved = await AsyncStorage.getItem(PROGRESS_KEY);
    if (!saved) return emptyProgress;
    const parsed = JSON.parse(saved) as Partial<Progress>;
    return {
      best: parsed.best ?? {},
      stats: { ...emptyProgress.stats, ...parsed.stats },
      unlocked: parsed.unlocked ?? [],
    };
  } catch {
    return emptyProgress;
  }
}

export async function saveProgress(progress: Progress): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // if saving fails, the game still works, it just won't remember
  }
}

// A higher score wins; if scores are equal, fewer moves wins
export function isBetter(result: GameResult, old: LevelBest | undefined): boolean {
  if (!old) return true;
  if (result.score !== old.score) return result.score > old.score;
  return result.moves < old.moves;
}

// Work out the new progress after a win (pure: no saving here)
export function applyWin(progress: Progress, result: GameResult) {
  const isNewBest = isBetter(result, progress.best[result.level]);

  const stats: Stats = {
    gamesWon: progress.stats.gamesWon + 1,
    bestCombo: Math.max(progress.stats.bestCombo, result.bestCombo),
    levelsWon: progress.stats.levelsWon.includes(result.level)
      ? progress.stats.levelsWon
      : [...progress.stats.levelsWon, result.level],
  };

  const newlyUnlocked = achievements.filter(
    (a) => !progress.unlocked.includes(a.id) && a.isEarned(result, stats),
  );

  const next: Progress = {
    best: isNewBest
      ? {
          ...progress.best,
          [result.level]: {
            score: result.score,
            moves: result.moves,
            seconds: result.seconds,
            stars: result.stars,
          },
        }
      : progress.best,
    stats,
    unlocked: [...progress.unlocked, ...newlyUnlocked.map((a) => a.id)],
  };

  return { progress: next, isNewBest, newlyUnlocked };
}
