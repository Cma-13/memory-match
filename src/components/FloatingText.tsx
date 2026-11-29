import { useEffect, useRef } from "react";
import { Animated, StyleSheet } from "react-native";
import { colors, fonts } from "../theme";

export type Popup = {
  text: string;
  tone: "good" | "bad";
  key: number; // a new key restarts the animation
};

// Text that pops up over the board and floats away ("+100", "Combo x2!", "Oops!")
export default function FloatingText({ popup }: { popup: Popup | null }) {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!popup) return;
    progress.setValue(0);
    Animated.timing(progress, { toValue: 1, duration: 1100, useNativeDriver: true }).start();
  }, [popup, progress]);

  if (!popup) return null;

  return (
    <Animated.Text
      pointerEvents="none"
      style={[
        styles.text,
        popup.tone === "good" ? styles.good : styles.bad,
        {
          opacity: progress.interpolate({ inputRange: [0, 0.15, 0.7, 1], outputRange: [0, 1, 1, 0] }),
          transform: [
            { translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [10, -50] }) },
            { scale: progress.interpolate({ inputRange: [0, 0.15, 0.3, 1], outputRange: [0.6, 1.2, 1, 1] }) },
          ],
        },
      ]}
    >
      {popup.text}
    </Animated.Text>
  );
}

const styles = StyleSheet.create({
  text: {
    position: "absolute",
    alignSelf: "center",
    top: "42%",
    zIndex: 10,
    elevation: 10,
    fontFamily: fonts.bold,
    fontSize: 30,
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderRadius: 18,
    overflow: "hidden",
    color: colors.white,
    textShadowColor: "rgba(107, 74, 122, 0.35)",
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  good: {
    backgroundColor: "rgba(244, 143, 177, 0.92)",
  },
  bad: {
    backgroundColor: "rgba(169, 139, 230, 0.92)",
  },
});
