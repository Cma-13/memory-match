import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef, useState } from "react";
import { Animated, Pressable, StyleSheet, View } from "react-native";
import type { Card } from "../data/cards";

// What this component needs to be given (its "props")
type MemoryCardProps = {
  card: Card;
  onPress: () => void;
};

// Draws ONE card with a flip animation.
// It doesn't know the game rules, it just shows the card and reports taps.
export default function MemoryCard({ card, onPress }: MemoryCardProps) {
  // Which side is drawn right now (changes in the middle of the flip)
  const [showFront, setShowFront] = useState(card.isFlipped);

  // Card width: 1 = full width, 0 = squeezed to a thin line
  const scale = useRef(new Animated.Value(1)).current;

  // When the card should flip: squeeze → swap side → stretch back
  useEffect(() => {
    // Already showing the right side: just make sure it's full width
    if (card.isFlipped === showFront) {
      Animated.timing(scale, {
        toValue: 1,
        duration: 150,
        useNativeDriver: false,
      }).start();
      return;
    }

    // 1. Squeeze the card to a thin line
    const squeeze = Animated.timing(scale, {
      toValue: 0,
      duration: 150,
      useNativeDriver: false,
    });

    squeeze.start(({ finished }) => {
      if (!finished) {
        return; // the flip was interrupted, so don't swap
      }
      // 2. Swap to the other side while the card is thin
      setShowFront(card.isFlipped);
      // 3. The early-return branch above stretches it back to full width
    });

    // Cleanup: stop the squeeze if the card changes again mid-flip
    return () => squeeze.stop();
  }, [card.isFlipped, showFront, scale]);

  return (
    <Pressable
      onPress={onPress}
      style={[styles.container, card.isMatched && styles.containerMatched]}
    >
      <Animated.View
        style={[
          styles.face,
          showFront
            ? {
                backgroundColor: card.color,
                borderColor: card.isMatched ? "#00E676" : "#FFFFFF",
              }
            : styles.back,
          { transform: [{ scaleX: scale }] },
        ]}
      >
        {showFront ? (
          // FRONT: big white icon on the card's own colour
          <MaterialCommunityIcons name={card.icon} size={52} color="#FFFFFF" />
        ) : (
          // BACK: navy with a gold star inside an inner border
          <View style={styles.backInner}>
            <MaterialCommunityIcons
              name="star-four-points"
              size={34}
              color="#F5C542"
            />
          </View>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 90,
    height: 110,
  },
  containerMatched: {
    opacity: 0.6, // faded, so you can see which pairs are done
  },
  face: {
    flex: 1, // fill the whole 90 × 110 container
    borderRadius: 14,
    borderWidth: 3,
    alignItems: "center",
    justifyContent: "center",
  },
  back: {
    backgroundColor: "#1E2A78", // navy
    borderColor: "#F5C542", // gold
    padding: 6,
  },
  backInner: {
    width: "100%",
    height: "100%",
    borderRadius: 9,
    borderWidth: 1,
    borderColor: "#F5C542",
    alignItems: "center",
    justifyContent: "center",
  },
});
