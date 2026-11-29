import type { ImageSourcePropType } from "react-native";

// Every animal that can appear on a card
export type AnimalId =
  | "cat"
  | "bunny"
  | "bear"
  | "panda"
  | "fox"
  | "frog"
  | "chick"
  | "pig";

type Animal = {
  name: string;
  image: ImageSourcePropType;
  tint: string; // pastel background colour behind the animal
};

export const animals: Record<AnimalId, Animal> = {
  cat: { name: "Kitty", image: require("../../assets/images/cards/cat.png"), tint: "#FFF0F5" },
  bunny: { name: "Bunny", image: require("../../assets/images/cards/bunny.png"), tint: "#EAF4FF" },
  bear: { name: "Teddy", image: require("../../assets/images/cards/bear.png"), tint: "#FFF3E6" },
  panda: { name: "Panda", image: require("../../assets/images/cards/panda.png"), tint: "#F1F1F7" },
  fox: { name: "Foxy", image: require("../../assets/images/cards/fox.png"), tint: "#FFF0E3" },
  frog: { name: "Froggy", image: require("../../assets/images/cards/frog.png"), tint: "#EDFAEA" },
  chick: { name: "Chicky", image: require("../../assets/images/cards/chick.png"), tint: "#FFFBE3" },
  pig: { name: "Piggy", image: require("../../assets/images/cards/pig.png"), tint: "#FFEFF3" },
};

// The order animals are used in (Easy uses the first 4, Hard uses all 8)
export const animalIds: AnimalId[] = ["cat", "bunny", "bear", "panda", "fox", "frog", "chick", "pig"];

// The picture on the back of every card
export const cardBack: ImageSourcePropType = require("../../assets/images/cards/back.png");
