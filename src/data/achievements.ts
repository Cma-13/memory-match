import type { MaterialCommunityIcons } from "@expo/vector-icons";
import type { LevelId } from "./levels";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

// Everything about one finished game
export type GameResult = {
  level: LevelId;
  pairs: number;
  moves: number;
  seconds: number;
  score: number;
  stars: 1 | 2 | 3;
  bestCombo: number;
};

export type Stats = {
  gamesWon: number;
  bestCombo: number;
  levelsWon: LevelId[];
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: IconName;
  color: string;
  // Is it earned by this game? `stats` already includes this game.
  isEarned: (result: GameResult, stats: Stats) => boolean;
};

export const achievements: Achievement[] = [
  {
    id: "first_win",
    title: "First Paw Step",
    description: "Win your first game",
    icon: "paw",
    color: "#F48FB1",
    isEarned: () => true,
  },
  {
    id: "perfect",
    title: "Perfect Memory",
    description: "Win without a single wrong pair",
    icon: "brain",
    color: "#A98BE6",
    isEarned: (r) => r.moves === r.pairs,
  },
  {
    id: "three_stars",
    title: "Superstar",
    description: "Earn 3 stars in a game",
    icon: "star-shooting",
    color: "#F2C14E",
    isEarned: (r) => r.stars === 3,
  },
  {
    id: "combo_3",
    title: "Combo Kitty",
    description: "Find 3 pairs in a row",
    icon: "fire",
    color: "#FF9E7A",
    isEarned: (r) => r.bestCombo >= 3,
  },
  {
    id: "speedy",
    title: "Speedy Paws",
    description: "Win Medium or Hard in 5 seconds per pair",
    icon: "timer-sand",
    color: "#7DC8F0",
    isEarned: (r) => r.level !== "easy" && r.seconds <= r.pairs * 5,
  },
  {
    id: "hard_win",
    title: "Brave Bunny",
    description: "Win a game on Hard",
    icon: "shield-star",
    color: "#7DD3AE",
    isEarned: (r) => r.level === "hard",
  },
  {
    id: "all_levels",
    title: "Explorer",
    description: "Win on Easy, Medium and Hard",
    icon: "map-marker-star",
    color: "#F0A3D0",
    isEarned: (_r, s) => ["easy", "medium", "hard"].every((l) => s.levelsWon.includes(l as LevelId)),
  },
  {
    id: "dedicated",
    title: "Dedicated Friend",
    description: "Win 10 games",
    icon: "heart-multiple",
    color: "#E06D96",
    isEarned: (_r, s) => s.gamesWon >= 10,
  },
];
