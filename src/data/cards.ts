import { animalIds, type AnimalId } from "./animals";

// What one card looks like
export type Card = {
  id: number;
  animal: AnimalId; // which animal is on the front
  isFlipped: boolean;
  isMatched: boolean;
};

// Shuffle a list randomly (Fisher-Yates shuffle)
export function shuffle<T>(items: T[], random: () => number = Math.random): T[] {
  const copy = [...items]; // work on a copy, never the original
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1)); // random position from 0 to i
    [copy[i], copy[j]] = [copy[j], copy[i]]; // swap the two items
  }
  return copy;
}

// Build a fresh, shuffled deck with the given number of pairs
export function createDeck(pairs: number, random: () => number = Math.random): Card[] {
  const chosen = shuffle(animalIds, random).slice(0, pairs); // pick random animals
  const deck = [...chosen, ...chosen]; // every animal twice
  return shuffle(deck, random).map((animal, index) => ({
    id: index + 1,
    animal,
    isFlipped: false,
    isMatched: false,
  }));
}
