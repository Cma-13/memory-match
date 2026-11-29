import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { colors } from "../theme";

// Keep the splash screen up until the fonts are ready
SplashScreen.preventAutoHideAsync();

// The frame around all screens: loads fonts, then shows a stack of screens
export default function RootLayout() {
  const [loaded, error] = useFonts({
    "Fredoka-Medium": require("../../assets/fonts/Fredoka_500Medium.ttf"),
    "Fredoka-SemiBold": require("../../assets/fonts/Fredoka_600SemiBold.ttf"),
    "Fredoka-Bold": require("../../assets/fonts/Fredoka_700Bold.ttf"),
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null; // still loading: the splash screen stays visible
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: "slide_from_right",
          contentStyle: { backgroundColor: colors.background },
        }}
      />
    </>
  );
}
