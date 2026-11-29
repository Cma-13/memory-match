import type { Card } from "../data/cards";

// What happened after a tap
export type FlipOutcome =
  | "ignored" // tap not allowed (waiting, already open, already matched)
  | "first" // first card of a turn
  | "match" // second card matched the first
  | "mismatch"; // second card did not match

export type FlipResult = {
  cards: Card[];
  selected: number[]; // ids of open, unmatched cards this turn
  outcome: FlipOutcome;
  pairIds: number[]; // the two cards compared (for match / mismatch)
};

// The core rule of the game: what happens when card `id` is tapped
export function flipCard(
  cards: Card[],
  selected: number[],
  id: number,
  isLocked: boolean,
): FlipResult {
  const tapped = cards.find((card) => card.id === id);

  // Ignore taps while waiting, on open cards, on matched cards, or if 2 are already open
  if (!tapped || isLocked || tapped.isFlipped || tapped.isMatched || selected.length >= 2) {
    return { cards, selected, outcome: "ignored", pairIds: [] };
  }

  const flipped = cards.map((card) => (card.id === id ? { ...card, isFlipped: true } : card));
  const newSelected = [...selected, id];

  if (newSelected.length < 2) {
    return { cards: flipped, selected: newSelected, outcome: "first", pairIds: [] };
  }

  const [firstId, secondId] = newSelected;
  const first = flipped.find((card) => card.id === firstId);
  const second = flipped.find((card) => card.id === secondId);

  if (first && second && first.animal === second.animal) {
    const matched = flipped.map((card) =>
      card.id === firstId || card.id === secondId ? { ...card, isMatched: true } : card,
    );
    return { cards: matched, selected: [], outcome: "match", pairIds: [firstId, secondId] };
  }

  // Mismatch: both stay open until hideCards is called after a short wait
  return { cards: flipped, selected: newSelected, outcome: "mismatch", pairIds: [firstId, secondId] };
}

// Turn the given cards face-down again (used after a mismatch)
export function hideCards(cards: Card[], ids: number[]): Card[] {
  return cards.map((card) =>
    ids.includes(card.id) && !card.isMatched ? { ...card, isFlipped: false } : card,
  );
}

// True when every card has been matched
export function isComplete(cards: Card[]): boolean {
  return cards.length > 0 && cards.every((card) => card.isMatched);
}

// How many pairs have been found so far
export function pairsFound(cards: Card[]): number {
  return cards.filter((card) => card.isMatched).length / 2;
}
