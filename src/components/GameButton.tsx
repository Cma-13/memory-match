import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "../theme";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type GameButtonProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "lavender";
  icon?: IconName; // optional icon before the label
  small?: boolean;
};

const palette = {
  primary: { bg: colors.pink, edge: colors.pinkDark, text: colors.white },
  secondary: { bg: colors.white, edge: "#EBC9D8", text: colors.pinkDark },
  lavender: { bg: colors.lavender, edge: colors.lavenderDark, text: colors.white },
};

// A chunky, cute button that sinks down a little when pressed
export default function GameButton({
  label,
  onPress,
  disabled = false,
  variant = "primary",
  icon,
  small = false,
}: GameButtonProps) {
  const c = palette[variant];

  return (
    <Pressable onPress={onPress} disabled={disabled} style={styles.wrapper}>
      {({ pressed }) => (
        <View
          style={[
            styles.button,
            small && styles.small,
            {
              backgroundColor: c.bg,
              borderBottomColor: c.edge,
              borderBottomWidth: pressed ? 2 : 5,
              marginTop: pressed ? 3 : 0,
              opacity: disabled ? 0.5 : 1,
            },
          ]}
        >
          {icon && (
            <MaterialCommunityIcons name={icon} size={small ? 18 : 22} color={c.text} />
          )}
          <Text style={[styles.label, small && styles.labelSmall, { color: c.text }]}>
            {label}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginTop: 12,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    minWidth: 220,
    paddingVertical: 13,
    paddingHorizontal: 28,
    borderRadius: 28,
  },
  small: {
    minWidth: 0,
    paddingVertical: 9,
    paddingHorizontal: 18,
    borderRadius: 22,
  },
  label: {
    fontFamily: fonts.bold,
    fontSize: 20,
  },
  labelSmall: {
    fontSize: 16,
  },
});
