import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Background from "../components/Background";
import GameButton from "../components/GameButton";
import StarRow from "../components/StarRow";
import { achievements } from "../data/achievements";
import { animals, cardBack } from "../data/animals";
import { levelOrder, levels, type LevelId } from "../data/levels";
import { colors, fonts } from "../theme";
import { emptyProgress, loadProgress, type Progress } from "../utils/progress";

// The first screen: title, level picker, play button, achievements
export default function HomeScreen() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const [level, setLevel] = useState<LevelId>("easy");

  // Reload saved progress every time this screen comes back into view
  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, []),
  );

  // Gentle up-and-down float for the mascot cards
  const float = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(float, { toValue: 1, duration: 1400, useNativeDriver: true }),
        Animated.timing(float, { toValue: 0, duration: 1400, useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [float]);
  const floatY = float.interpolate({ inputRange: [0, 1], outputRange: [0, -10] });

  return (
    <View style={styles.root}>
      <Background />
      <SafeAreaView style={styles.safeArea}>
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          {/* Mascot cards */}
          <Animated.View style={[styles.mascots, { transform: [{ translateY: floatY }] }]}>
            <View style={[styles.mascotCard, styles.mascotBack]}>
              <Image source={cardBack} style={styles.mascotBackImage} resizeMode="cover" />
            </View>
            <View style={[styles.mascotCard, styles.mascotFront]}>
              <Image source={animals.bunny.image} style={styles.mascotImage} />
            </View>
          </Animated.View>

          <Text style={styles.title}>Memory Match</Text>
          <View style={styles.subtitleRow}>
            <MaterialCommunityIcons name="paw" size={16} color={colors.pink} />
            <Text style={styles.subtitle}>Find all the cute pairs!</Text>
            <MaterialCommunityIcons name="paw" size={16} color={colors.pink} />
          </View>

          {/* Level picker */}
          <View style={styles.panel}>
            <Text style={styles.panelTitle}>Choose a level</Text>
            {levelOrder.map((id) => {
              const lv = levels[id];
              const best = progress.best[id];
              const isSelected = level === id;
              return (
                <Pressable key={id} onPress={() => setLevel(id)}>
                  <View
                    style={[
                      styles.levelRow,
                      { borderColor: isSelected ? lv.colorDark : colors.boardBorder },
                      isSelected && { backgroundColor: lv.color },
                    ]}
                  >
                    <View style={[styles.levelDot, { backgroundColor: lv.colorDark }]}>
                      <Text style={styles.levelDotText}>{lv.pairs * 2}</Text>
                    </View>
                    <View style={styles.levelInfo}>
                      <Text style={styles.levelName}>{lv.label}</Text>
                      <Text style={styles.levelBest}>
                        {best ? `Best: ${best.score.toLocaleString()} pts` : `${lv.pairs} pairs`}
                      </Text>
                    </View>
                    <StarRow stars={best?.stars ?? 0} size={18} />
                    {isSelected && (
                      <MaterialCommunityIcons name="check-circle" size={22} color={lv.colorDark} />
                    )}
                  </View>
                </Pressable>
              );
            })}
          </View>

          <GameButton
            label="Play"
            icon="play"
            onPress={() => router.push({ pathname: "/game", params: { level } })}
          />
          <GameButton
            label={`Achievements ${progress.unlocked.length}/${achievements.length}`}
            icon="trophy"
            variant="lavender"
            onPress={() => router.push("/achievements")}
          />

          {/* How to play */}
          <View style={styles.howTo}>
            <Text style={styles.howToTitle}>How to play</Text>
            <Text style={styles.howToText}>Tap two cards to flip them. Same animal? They stay open!</Text>
            <Text style={styles.howToText}>Find pairs in a row for combo points, and finish fast for a time bonus.</Text>
            {progress.stats.gamesWon > 0 && (
              <Text style={styles.wins}>
                Games won: {progress.stats.gamesWon} · Best combo: x{progress.stats.bestCombo}
              </Text>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  mascots: {
    width: 180,
    height: 140,
    marginBottom: 6,
  },
  mascotCard: {
    position: "absolute",
    width: 96,
    height: 112,
    borderRadius: 18,
    borderWidth: 4,
    borderColor: colors.white,
    overflow: "hidden",
    alignItems: "center",
    justifyContent: "center",
  },
  mascotBack: {
    left: 14,
    top: 10,
    transform: [{ rotate: "-12deg" }],
    backgroundColor: "#F9C6D2",
  },
  mascotFront: {
    right: 14,
    top: 18,
    transform: [{ rotate: "10deg" }],
    backgroundColor: animals.bunny.tint,
  },
  mascotBackImage: {
    width: 88,
    height: 104,
  },
  mascotImage: {
    width: 80,
    height: 80,
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 42,
    color: colors.pinkDark,
    textShadowColor: colors.white,
    textShadowOffset: { width: 0, height: 3 },
    textShadowRadius: 0,
  },
  subtitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 18,
  },
  subtitle: {
    fontFamily: fonts.semiBold,
    fontSize: 16,
    color: colors.text,
  },
  panel: {
    width: "100%",
    maxWidth: 380,
    backgroundColor: colors.board,
    borderRadius: 26,
    padding: 16,
    gap: 10,
    borderBottomWidth: 5,
    borderBottomColor: colors.boardBorder,
  },
  panelTitle: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
    textAlign: "center",
  },
  levelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 2.5,
    borderRadius: 18,
    paddingVertical: 10,
    paddingHorizontal: 12,
    backgroundColor: colors.white,
  },
  levelDot: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
  },
  levelDotText: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.white,
  },
  levelInfo: {
    flex: 1,
  },
  levelName: {
    fontFamily: fonts.bold,
    fontSize: 18,
    color: colors.text,
  },
  levelBest: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSoft,
  },
  howTo: {
    width: "100%",
    maxWidth: 380,
    marginTop: 18,
    padding: 14,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.7)",
    gap: 4,
  },
  howToTitle: {
    fontFamily: fonts.bold,
    fontSize: 16,
    color: colors.pinkDark,
  },
  howToText: {
    fontFamily: fonts.medium,
    fontSize: 14,
    color: colors.text,
  },
  wins: {
    fontFamily: fonts.semiBold,
    fontSize: 13,
    color: colors.lavenderDark,
    marginTop: 4,
  },
});
