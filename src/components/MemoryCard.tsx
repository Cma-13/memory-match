import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Animated, Image, Pressable, StyleSheet, View } from "react-native";
import { animals, cardBack } from "../data/animals";
import type { Card } from "../data/cards";
import { colors } from "../theme";

type MemoryCardProps = {
  card: Card;
  width: number;
  height: number;
  isWrong: boolean; // part of a wrong pair right now (shakes + turns red)
  onPress: () => void;
};

// One card: squeeze-flip animation, a bounce when matched, a shake when wrong.
// It doesn't know the game rules; it just shows the card and reports taps.
export default function MemoryCard({ card, width, height, isWrong, onPress }: MemoryCardProps) {
  // Which side is drawn (changes in the middle of the flip)
  const [showFront, setShowFront] = useState(card.isFlipped);

  // All animations run in JavaScript (useNativeDriver: false) so they never clash
  const squeeze = useRef(new Animated.Value(1)).current; // 1 = full width, 0 = thin line
  const pop = useRef(new Animated.Value(1)).current; // size bounce
  const shake = useRef(new Animated.Value(0)).current; // left-right wobble

  // 🔄 Flip: squeeze → swap side → stretch back
  useEffect(() => {
    if (card.isFlipped === showFront) {
      Animated.timing(squeeze, { toValue: 1, duration: 140, useNativeDriver: false }).start();
      return;
    }
    const half = Animated.timing(squeeze, { toValue: 0, duration: 140, useNativeDriver: false });
    half.start(({ finished }) => {
      if (finished) setShowFront(card.isFlipped);
    });
    return () => half.stop();
  }, [card.isFlipped, showFront, squeeze]);

  // 🎉 Matched: a happy bounce
  useEffect(() => {
    if (!card.isMatched) return;
    Animated.sequence([
      Animated.delay(150),
      Animated.spring(pop, { toValue: 1.12, speed: 40, bounciness: 14, useNativeDriver: false }),
      Animated.spring(pop, { toValue: 1, speed: 20, bounciness: 10, useNativeDriver: false }),
    ]).start();
  }, [card.isMatched, pop]);

  // ❌ Wrong pair: a quick shake
  useEffect(() => {
    if (!isWrong) return;
    shake.setValue(0);
    Animated.sequence([
      Animated.delay(200),
      ...[8, -8, 6, -6, 3, 0].map((x) =>
        Animated.timing(shake, { toValue: x, duration: 45, useNativeDriver: false }),
      ),
    ]).start();
  }, [isWrong, shake]);

  const animal = animals[card.animal];
  const frontColor = card.isMatched ? colors.mint : isWrong ? colors.wrong : animal.tint;
  const borderColor = !showFront
    ? colors.white
    : card.isMatched
      ? colors.mintBorder
      : isWrong
        ? colors.wrongBorder
        : "#F3C6D6";

  return (
    <Pressable onPress={onPress} accessibilityLabel={showFront ? animal.name : "Hidden card"}>
      <Animated.View
        style={[
          styles.card,
          {
            width,
            height,
            borderRadius: width * 0.16,
            borderColor,
            backgroundColor: showFront ? frontColor : "#F9C6D2",
            transform: [{ scaleX: squeeze }, { scale: pop }, { translateX: shake }],
          },
        ]}
      >
        {showFront ? (
          <Image
            source={animal.image}
            style={{ width: width * 0.8, height: width * 0.8 }}
            resizeMode="contain"
          />
        ) : (
          <Image
            source={cardBack}
            style={[styles.back, { width: width - 6, height: height - 8 }]}
            resizeMode="cover"
          />
        )}

        {/* Little green tick on matched cards */}
        {showFront && card.isMatched && (
          <View style={styles.tick}>
            <MaterialCommunityIcons name="check-circle" size={Math.max(16, width * 0.2)} color={colors.mintBorder} />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderBottomWidth: 5,
  },
  back: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  tick: {
    position: "absolute",
    top: 3,
    right: 3,
    backgroundColor: colors.white,
    borderRadius: 20,
  },
});
