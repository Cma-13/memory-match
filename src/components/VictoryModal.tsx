import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import type { Achievement, GameResult } from "../data/achievements";
import { animals } from "../data/animals";
import { accuracy } from "../game/scoring";
import { colors, fonts } from "../theme";
import { formatTime } from "../utils/formatTime";
import GameButton from "./GameButton";
import StarRow from "./StarRow";

export type VictoryInfo = {
  result: GameResult;
  timeBonus: number;
  isNewBest: boolean;
  newlyUnlocked: Achievement[];
};

type VictoryModalProps = {
  info: VictoryInfo;
  onPlayAgain: () => void;
  onNextLevel: (() => void) | null; // null on the last level
  onHome: () => void;
};

// Message for 1, 2 and 3 stars
const cheers = ["You did it!", "Amazing!", "Purr-fect!"];

// The win screen: stars, stats, new best, unlocked achievements and buttons
export default function VictoryModal({ info, onPlayAgain, onNextLevel, onHome }: VictoryModalProps) {
  const appear = useRef(new Animated.Value(0)).current;
  const { result } = info;

  useEffect(() => {
    Animated.spring(appear, { toValue: 1, speed: 10, bounciness: 9, useNativeDriver: true }).start();
  }, [appear]);

  const stats = [
    { icon: "star-four-points" as const, label: "Score", value: result.score.toLocaleString() },
    { icon: "timer-outline" as const, label: "Time", value: formatTime(result.seconds) },
    { icon: "paw" as const, label: "Moves", value: String(result.moves) },
    { icon: "target" as const, label: "Accuracy", value: `${accuracy(result.moves, result.pairs)}%` },
    { icon: "fire" as const, label: "Best combo", value: `x${result.bestCombo}` },
    { icon: "lightning-bolt" as const, label: "Time bonus", value: `+${info.timeBonus}` },
  ];

  return (
    <View style={styles.overlay}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.panel,
            {
              opacity: appear,
              transform: [{ scale: appear.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }) }],
            },
          ]}
        >
          {/* Happy animals on top */}
          <View style={styles.mascots}>
            <Image source={animals.cat.image} style={[styles.mascot, { transform: [{ rotate: "-12deg" }] }]} />
            <Image source={animals.bunny.image} style={[styles.mascot, styles.mascotBig]} />
            <Image source={animals.chick.image} style={[styles.mascot, { transform: [{ rotate: "12deg" }] }]} />
          </View>

          <Text style={styles.title}>{cheers[result.stars - 1]}</Text>
          <StarRow stars={result.stars} size={44} animate />

          {info.isNewBest && (
            <View style={styles.newBest}>
              <MaterialCommunityIcons name="crown" size={18} color={colors.white} />
              <Text style={styles.newBestText}>New best score!</Text>
            </View>
          )}

          <View style={styles.grid}>
            {stats.map((s) => (
              <View key={s.label} style={styles.stat}>
                <MaterialCommunityIcons name={s.icon} size={18} color={colors.pink} />
                <Text style={styles.statValue}>{s.value}</Text>
                <Text style={styles.statLabel}>{s.label}</Text>
              </View>
            ))}
          </View>

          {info.newlyUnlocked.length > 0 && (
            <View style={styles.unlocked}>
              <Text style={styles.unlockedTitle}>Achievement unlocked!</Text>
              {info.newlyUnlocked.map((a) => (
                <View key={a.id} style={styles.badgeRow}>
                  <View style={[styles.badgeIcon, { backgroundColor: a.color }]}>
                    <MaterialCommunityIcons name={a.icon} size={18} color={colors.white} />
                  </View>
                  <Text style={styles.badgeText}>{a.title}</Text>
                </View>
              ))}
            </View>
          )}

          {onNextLevel && <GameButton label="Next level" icon="arrow-right-bold" onPress={onNextLevel} />}
          <GameButton
            label="Play again"
            icon="refresh"
            variant={onNextLevel ? "lavender" : "primary"}
            onPress={onPlayAgain}
          />
          <GameButton label="Home" icon="home-heart" variant="secondary" onPress={onHome} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.overlay,
  },
  scroll: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  panel: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colors.board,
    borderRadius: 32,
    paddingHorizontal: 22,
    paddingBottom: 22,
    paddingTop: 56,
    alignItems: "center",
    borderBottomWidth: 6,
    borderBottomColor: colors.boardBorder,
    marginTop: 40,
  },
  mascots: {
    position: "absolute",
    top: -48,
    flexDirection: "row",
    alignItems: "flex-end",
  },
  mascot: {
    width: 70,
    height: 70,
  },
  mascotBig: {
    width: 96,
    height: 96,
    marginHorizontal: -6,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 32,
    color: colors.pinkDark,
    marginBottom: 6,
  },
  newBest: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.gold,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginTop: 10,
  },
  newBestText: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.white,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },
  stat: {
    width: "30%",
    minWidth: 90,
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 8,
    borderWidth: 2,
    borderColor: colors.pinkLight,
  },
  statValue: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
  },
  statLabel: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textSoft,
  },
  unlocked: {
    width: "100%",
    backgroundColor: "#F4EEFF",
    borderRadius: 18,
    padding: 12,
    marginTop: 14,
    gap: 6,
  },
  unlockedTitle: {
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.lavenderDark,
    textAlign: "center",
  },
  badgeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  badgeIcon: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeText: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.text,
  },
});
