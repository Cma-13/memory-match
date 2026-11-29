import { useEffect, useRef } from "react";
import { Animated, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "../theme";

type ProgressBarProps = {
  found: number;
  total: number;
  width: number;
};

// "Pairs 3 / 6" with a bar that fills up smoothly
export default function ProgressBar({ found, total, width }: ProgressBarProps) {
  const fill = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fill, {
      toValue: total === 0 ? 0 : found / total,
      duration: 400,
      useNativeDriver: false, // width can't use the native driver
    }).start();
  }, [found, total, fill]);

  return (
    <View style={[styles.wrapper, { width }]}>
      <View style={styles.labelRow}>
        <Text style={styles.label}>Pairs found</Text>
        <Text style={styles.label}>
          {found} / {total}
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            { width: fill.interpolate({ inputRange: [0, 1], outputRange: ["0%", "100%"] }) },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 12,
  },
  labelRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    paddingHorizontal: 4,
  },
  label: {
    fontFamily: fonts.semiBold,
    fontSize: 14,
    color: colors.textSoft,
  },
  track: {
    height: 14,
    borderRadius: 7,
    backgroundColor: colors.white,
    borderWidth: 2,
    borderColor: colors.boardBorder,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 7,
    backgroundColor: colors.pink,
  },
});
