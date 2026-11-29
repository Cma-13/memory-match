import { MaterialCommunityIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import Background from "../components/Background";
import RoundButton from "../components/RoundButton";
import { achievements } from "../data/achievements";
import { colors, fonts } from "../theme";
import { emptyProgress, loadProgress, type Progress } from "../utils/progress";

// List of all achievements, earned ones in colour, locked ones greyed out
export default function AchievementsScreen() {
  const [progress, setProgress] = useState<Progress>(emptyProgress);

  useFocusEffect(
    useCallback(() => {
      loadProgress().then(setProgress);
    }, []),
  );

  const count = progress.unlocked.length;

  return (
    <View style={styles.root}>
      <Background />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <RoundButton icon="arrow-left" label="Back" onPress={() => router.back()} />
          <Text style={styles.title}>Achievements</Text>
          <View style={styles.headerSpacer} />
        </View>

        <ScrollView contentContainerStyle={styles.list}>
          <Text style={styles.count}>
            {count} of {achievements.length} unlocked
          </Text>
          {achievements.map((a) => {
            const isUnlocked = progress.unlocked.includes(a.id);
            return (
              <View key={a.id} style={[styles.item, !isUnlocked && styles.itemLocked]}>
                <View style={[styles.icon, { backgroundColor: isUnlocked ? a.color : colors.starEmpty }]}>
                  <MaterialCommunityIcons
                    name={isUnlocked ? a.icon : "lock"}
                    size={26}
                    color={colors.white}
                  />
                </View>
                <View style={styles.itemText}>
                  <Text style={[styles.itemTitle, !isUnlocked && styles.textLocked]}>{a.title}</Text>
                  <Text style={styles.itemDescription}>{a.description}</Text>
                </View>
                {isUnlocked && (
                  <MaterialCommunityIcons name="check-decagram" size={24} color={colors.mintBorder} />
                )}
              </View>
            );
          })}
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safeArea: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  headerSpacer: { width: 46 },
  title: {
    fontFamily: fonts.bold,
    fontSize: 26,
    color: colors.pinkDark,
  },
  list: {
    padding: 16,
    gap: 10,
    alignItems: "stretch",
    width: "100%",
    maxWidth: 480,
    alignSelf: "center",
  },
  count: {
    fontFamily: fonts.semiBold,
    fontSize: 15,
    color: colors.textSoft,
    textAlign: "center",
    marginBottom: 4,
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: colors.board,
    borderRadius: 20,
    padding: 12,
    borderBottomWidth: 4,
    borderBottomColor: colors.boardBorder,
  },
  itemLocked: {
    opacity: 0.7,
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
  },
  itemText: { flex: 1 },
  itemTitle: {
    fontFamily: fonts.bold,
    fontSize: 17,
    color: colors.text,
  },
  textLocked: { color: colors.textSoft },
  itemDescription: {
    fontFamily: fonts.medium,
    fontSize: 13,
    color: colors.textSoft,
  },
});
