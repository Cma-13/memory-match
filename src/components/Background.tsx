import { Image, StyleSheet, View } from "react-native";
import { colors } from "../theme";

const paw = require("../../assets/images/paw.png");

// Where the paw prints sit (as % of the screen), how big, and how tilted
const paws = [
  { top: "4%", left: "6%", size: 46, rotate: "-20deg" },
  { top: "12%", left: "80%", size: 38, rotate: "15deg" },
  { top: "30%", left: "-3%", size: 54, rotate: "10deg" },
  { top: "46%", left: "86%", size: 48, rotate: "-12deg" },
  { top: "64%", left: "4%", size: 40, rotate: "25deg" },
  { top: "78%", left: "78%", size: 56, rotate: "-25deg" },
  { top: "90%", left: "30%", size: 36, rotate: "8deg" },
] as const;

// Soft lavender page with scattered paw prints, drawn behind every screen
export default function Background() {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[StyleSheet.absoluteFill, { backgroundColor: colors.background }]} />
      {paws.map((p, index) => (
        <Image
          key={index}
          source={paw}
          style={{
            position: "absolute",
            top: p.top,
            left: p.left,
            width: p.size,
            height: p.size,
            tintColor: colors.paw,
            transform: [{ rotate: p.rotate }],
          }}
        />
      ))}
    </View>
  );
}
