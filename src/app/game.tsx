import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Background from "../components/Background";
import FloatingText, { type Popup } from "../components/FloatingText";
import MemoryCard from "../components/MemoryCard";
import ProgressBar from "../components/ProgressBar";
import RoundButton from "../components/RoundButton";
import StarRow from "../components/StarRow";
import StatPill from "../components/StatPill";
import VictoryModal, { type VictoryInfo } from "../components/VictoryModal";
import type { GameResult } from "../data/achievements";
import { createDeck, type Card } from "../data/cards";
import { levels, nextLevel, toLevelId, type LevelId } from "../data/levels";
import { flipCard, hideCards, isComplete, pairsFound } from "../game/engine";
import { MISMATCH_PENALTY, matchPoints, starsFor, timeBonus } from "../game/scoring";
import { useGameFeedback } from "../hooks/useGameFeedback";
import { colors, fonts } from "../theme";
import { formatTime } from "../utils/formatTime";
import { applyWin, emptyProgress, loadProgress, saveProgress, type Progress } from "../utils/progress";

const CARD_RATIO = 1.15; // card height = width × 1.15
const GAP = 10; // space between cards
const BOARD_PADDING = 14;
const BOARD_BORDER = 2; // left/right border of the board
const WRONG_PAIR_DELAY = 850; // ms the wrong pair stays visible

// The screen reads the level from its address (/game?level=hard).
// `key={level}` makes a fresh game whenever the level changes.
export default function GameScreen() {
  const params = useLocalSearchParams<{ level?: string }>();
  const level = toLevelId(params.level);
  return <Game key={level} levelId={level} />;
}

function Game({ levelId }: { levelId: LevelId }) {
  const level = levels[levelId];
  const { width: screenWidth, height: screenHeight } = useWindowDimensions();

  const [cards, setCards] = useState<Card[]>(() => createDeck(level.pairs));
  const [selected, setSelected] = useState<number[]>([]); // open cards this turn
  const [isLocked, setIsLocked] = useState(false); // true while a wrong pair is showing
  const [wrongIds, setWrongIds] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0); // matches in a row right now
  const [bestCombo, setBestCombo] = useState(0);
  const [popup, setPopup] = useState<Popup | null>(null);
  const [victory, setVictory] = useState<VictoryInfo | null>(null);
  const [progress, setProgress] = useState<Progress>(emptyProgress);

  const feedback = useGameFeedback();
  const flipBackTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const victoryTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const hasWon = isComplete(cards);
  const isTimerRunning = hasStarted && !hasWon;

  // 📂 Load saved progress (best scores, achievements) once
  useEffect(() => {
    loadProgress().then(setProgress);
  }, []);

  // 🧹 Cancel waiting timers when the screen closes
  useEffect(() => {
    return () => {
      if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
      if (victoryTimer.current) clearTimeout(victoryTimer.current);
    };
  }, []);

  // ⏱️ Count seconds while playing
  useEffect(() => {
    if (!isTimerRunning) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [isTimerRunning]);

  function showPopup(text: string, tone: Popup["tone"]) {
    setPopup({ text, tone, key: Date.now() });
  }

  function handlePress(id: number) {
    const result = flipCard(cards, selected, id, isLocked || victory !== null);
    if (result.outcome === "ignored") return;

    if (!hasStarted) setHasStarted(true);
    setCards(result.cards);
    setSelected(result.selected);
    feedback.flip();

    if (result.outcome === "first") return;

    // Two cards are open: that's one move
    const newMoves = moves + 1;
    setMoves(newMoves);

    if (result.outcome === "match") {
      const newCombo = combo + 1;
      const points = matchPoints(newCombo);
      const newScore = score + points;
      const newBestCombo = Math.max(bestCombo, newCombo);
      setCombo(newCombo);
      setBestCombo(newBestCombo);
      setScore(newScore);
      showPopup(newCombo >= 2 ? `Combo x${newCombo}! +${points}` : `+${points}`, "good");

      if (isComplete(result.cards)) {
        feedback.win();
        finishGame(newMoves, newScore, newBestCombo);
      } else {
        feedback.match();
      }
      return;
    }

    // ❌ Mismatch: shake, lose a few points, flip back after a moment
    setCombo(0);
    setScore((s) => Math.max(0, s - MISMATCH_PENALTY));
    showPopup("Oops!", "bad");
    feedback.wrong();
    setIsLocked(true);
    setWrongIds(result.pairIds);
    flipBackTimer.current = setTimeout(() => {
      flipBackTimer.current = null;
      setCards((current) => hideCards(current, result.pairIds));
      setSelected([]);
      setWrongIds([]);
      setIsLocked(false);
    }, WRONG_PAIR_DELAY);
  }

  // 🏆 All pairs found: add the time bonus, save progress, show the victory screen
  function finishGame(finalMoves: number, scoreSoFar: number, finalBestCombo: number) {
    const bonus = timeBonus(seconds, level.pairs);
    const finalScore = scoreSoFar + bonus;
    const result: GameResult = {
      level: levelId,
      pairs: level.pairs,
      moves: finalMoves,
      seconds,
      score: finalScore,
      stars: starsFor(finalMoves, level.pairs),
      bestCombo: finalBestCombo,
    };
    const { progress: next, isNewBest, newlyUnlocked } = applyWin(progress, result);
    setProgress(next);
    saveProgress(next);
    setScore(finalScore);

    // Short pause so the last pair's bounce can be seen first
    victoryTimer.current = setTimeout(() => {
      setVictory({ result, timeBonus: bonus, isNewBest, newlyUnlocked });
    }, 900);
  }

  // 🔄 Start this level again
  function restartGame() {
    if (flipBackTimer.current) clearTimeout(flipBackTimer.current);
    if (victoryTimer.current) clearTimeout(victoryTimer.current);
    flipBackTimer.current = null;
    victoryTimer.current = null;
    setCards(createDeck(level.pairs));
    setSelected([]);
    setIsLocked(false);
    setWrongIds([]);
    setMoves(0);
    setSeconds(0);
    setHasStarted(false);
    setScore(0);
    setCombo(0);
    setBestCombo(0);
    setPopup(null);
    setVictory(null);
  }

  // 📐 Card size that fits this screen (phone, tablet or desktop)
  const rows = (level.pairs * 2) / level.columns;
  const maxBoardWidth = Math.min(screenWidth - 24, 760);
  const widthLimit =
    (maxBoardWidth - BOARD_PADDING * 2 - BOARD_BORDER * 2 - GAP * (level.columns - 1)) / level.columns;
  const heightForBoard = screenHeight - 290; // room for header, stats and progress bar
  const heightLimit = (heightForBoard - BOARD_PADDING * 2 - GAP * (rows - 1)) / rows / CARD_RATIO;
  const cardWidth = Math.floor(Math.max(58, Math.min(widthLimit, heightLimit, 170)));
  const cardHeight = Math.floor(cardWidth * CARD_RATIO);
  const boardWidth =
    cardWidth * level.columns + GAP * (level.columns - 1) + BOARD_PADDING * 2 + BOARD_BORDER * 2;

  const best = progress.best[levelId];
  const next = nextLevel(levelId);

  return (
    <View style={styles.root}>
      <Background />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          {/* Header: back, title + level, restart */}
          <View style={[styles.header, { width: boardWidth }]}>
            <RoundButton icon="arrow-left" label="Back" onPress={() => router.back()} />
            <View style={styles.headerCenter}>
              <Text style={styles.title}>Memory Match</Text>
              <View style={[styles.levelBadge, { backgroundColor: level.color }]}>
                <Text style={[styles.levelText, { color: colors.text }]}>{level.label}</Text>
              </View>
            </View>
            <RoundButton icon="refresh" label="Restart" onPress={restartGame} />
          </View>

          {/* Stats */}
          <View style={[styles.stats, { width: boardWidth }]}>
            <StatPill icon="timer-outline" label="Time" value={formatTime(seconds)} color={colors.lavenderDark} />
            <StatPill icon="paw" label="Moves" value={String(moves)} color={colors.pink} />
            <StatPill icon="star-four-points" label="Score" value={score.toLocaleString()} color={colors.goldDark} />
          </View>

          <ProgressBar found={pairsFound(cards)} total={level.pairs} width={boardWidth} />

          {/* Board */}
          <View style={[styles.board, { width: boardWidth, padding: BOARD_PADDING, gap: GAP }]}>
            {cards.map((card) => (
              <MemoryCard
                key={card.id}
                card={card}
                width={cardWidth}
                height={cardHeight}
                isWrong={wrongIds.includes(card.id)}
                onPress={() => handlePress(card.id)}
              />
            ))}
            <FloatingText popup={popup} />
          </View>

          {/* Combo + best score under the board */}
          <View style={[styles.footer, { width: boardWidth }]}>
            <Text style={styles.footerText}>{combo >= 2 ? `🔥 Combo x${combo}` : " "}</Text>
            <View style={styles.bestRow}>
              <Text style={styles.footerText}>
                {best ? `Best ${best.score.toLocaleString()}` : "No best yet"}
              </Text>
              {best && <StarRow stars={best.stars} size={16} />}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>

      {victory && (
        <VictoryModal
          info={victory}
          onPlayAgain={restartGame}
          onNextLevel={next ? () => router.setParams({ level: next }) : null}
          onHome={() => router.back()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  headerCenter: {
    alignItems: "center",
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 24,
    color: colors.pinkDark,
  },
  levelBadge: {
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 1,
    marginTop: 2,
  },
  levelText: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
  },
  stats: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 12,
  },
  board: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: colors.board,
    borderRadius: 28,
    borderWidth: BOARD_BORDER,
    borderColor: colors.boardBorder,
    borderBottomWidth: 6,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    paddingHorizontal: 6,
  },
  footerText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.text,
  },
  bestRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
});
