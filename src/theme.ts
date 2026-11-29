// One place for the game's colours and fonts, so every screen looks the same

export const colors = {
  background: "#F7E9F5", // soft lavender-pink page
  paw: "#EBD5EE", // paw prints in the background
  board: "#FFFAFC", // white board behind the cards
  boardBorder: "#F6DCE8",

  text: "#6B4A7A", // plum, for most text
  textSoft: "#A58AB0", // lighter text
  white: "#FFFFFF",

  pink: "#F48FB1", // main buttons
  pinkDark: "#E06D96", // button "shadow" edge
  pinkLight: "#FDE2EC",

  lavender: "#CDB8F5",
  lavenderDark: "#A98BE6",

  mint: "#CFF5E3", // matched card
  mintBorder: "#7DD3AE",
  wrong: "#FFD6DC", // wrong pair
  wrongBorder: "#FF8FA3",

  gold: "#FFC94D", // stars
  goldDark: "#E8A92A",
  starEmpty: "#EADCF0",
  overlay: "rgba(84, 52, 96, 0.45)",
};

// Font names must match the keys loaded in src/app/_layout.tsx
export const fonts = {
  medium: "Fredoka-Medium",
  semiBold: "Fredoka-SemiBold",
  bold: "Fredoka-Bold",
};
