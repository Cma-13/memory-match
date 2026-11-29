// The three difficulty levels
export type LevelId = "easy" | "medium" | "hard";

export type Level = {
  id: LevelId;
  label: string;
  pairs: number; // how many pairs of cards
  columns: number; // cards per row
  color: string; // badge colour on the home screen
  colorDark: string;
};

export const levels: Record<LevelId, Level> = {
  easy: { id: "easy", label: "Easy", pairs: 4, columns: 4, color: "#BFEFD9", colorDark: "#7DD3AE" },
  medium: { id: "medium", label: "Medium", pairs: 6, columns: 4, color: "#FFE3A3", colorDark: "#F2C14E" },
  hard: { id: "hard", label: "Hard", pairs: 8, columns: 4, color: "#FFC9D9", colorDark: "#F48FB1" },
};

export const levelOrder: LevelId[] = ["easy", "medium", "hard"];

// Turn any text (e.g. from the screen address) into a valid level, defaulting to Medium
export function toLevelId(value: unknown): LevelId {
  return value === "easy" || value === "medium" || value === "hard" ? value : "medium";
}

// The level after this one, or null after Hard
export function nextLevel(id: LevelId): LevelId | null {
  const index = levelOrder.indexOf(id);
  return levelOrder[index + 1] ?? null;
}
