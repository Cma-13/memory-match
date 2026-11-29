import { MaterialCommunityIcons } from "@expo/vector-icons";
import { StyleSheet, Text, View } from "react-native";
import { colors, fonts } from "../theme";

type IconName = keyof typeof MaterialCommunityIcons.glyphMap;

type StatPillProps = {
  icon: IconName;
  label: string;
  value: string;
  color: string; // icon colour
};

// A small rounded box showing one number (time, moves, score)
export default function StatPill({ icon, label, value, color }: StatPillProps) {
  return (
    <View style={styles.pill}>
      <MaterialCommunityIcons name={icon} size={20} color={color} />
      <View>
        <Text style={styles.label}>{label}</Text>
        <Text style={styles.value}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: colors.white,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderBottomWidth: 3,
    borderBottomColor: colors.boardBorder,
  },
  label: {
    fontFamily: fonts.medium,
    fontSize: 11,
    color: colors.textSoft,
  },
  value: {
    fontFamily: fonts.bold,
    fontSize: 17,
    color: colors.text,
  },
});
