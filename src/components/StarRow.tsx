import { MaterialCommunityIcons } from "@expo/vector-icons";
import { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { colors } from "../theme";

type StarRowProps = {
  stars: number; // how many are filled (0-3)
  size?: number;
  animate?: boolean; // pop the stars in one by one
};

// Three stars, filled or empty
export default function StarRow({ stars, size = 22, animate = false }: StarRowProps) {
  const scales = useRef([0, 1, 2].map(() => new Animated.Value(animate ? 0 : 1))).current;

  useEffect(() => {
    if (!animate) return;
    Animated.stagger(
      220,
      scales.map((s) =>
        Animated.spring(s, { toValue: 1, speed: 12, bounciness: 14, useNativeDriver: true }),
      ),
    ).start();
  }, [animate, scales]);

  return (
    <View style={styles.row}>
      {[0, 1, 2].map((i) => (
        <Animated.View
          key={i}
          style={{ transform: [{ scale: scales[i] }], marginTop: i === 1 && animate ? -size * 0.2 : 0 }}
        >
          <MaterialCommunityIcons
            name="star"
            size={i === 1 && animate ? size * 1.2 : size}
            color={i < stars ? colors.gold : colors.starEmpty}
          />
        </Animated.View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
  },
});
