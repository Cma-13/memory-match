import { MaterialCommunityIcons } from "@expo/vector-icons";
import { Pressable, StyleSheet, View } from "react-native";
import { colors } from "../theme";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type RoundButtonProps = {
  icon: IconName;
  onPress: () => void;
  label: string; // read out by screen readers
};

// A small round icon button (back, restart)
export default function RoundButton({ icon, onPress, label }: RoundButtonProps) {
  return (
    <Pressable onPress={onPress} accessibilityLabel={label} hitSlop={8}>
      {({ pressed }) => (
        <View
          style={[
            styles.button,
            { borderBottomWidth: pressed ? 1 : 4, marginTop: pressed ? 3 : 0 },
          ]}
        >
          <MaterialCommunityIcons name={icon} size={24} color={colors.pinkDark} />
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: colors.white,
    borderBottomColor: "#EBC9D8",
    alignItems: "center",
    justifyContent: "center",
  },
});
