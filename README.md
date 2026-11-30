<div align="center">

<img src="assets/images/icon.png" width="110" alt="Memory Match icon" />

# Memory Match 🐾

A small, cute memory card game for Android, built as a **learning project** to learn mobile app development with **React Native** and **Expo**.

[![Download APK](https://img.shields.io/badge/Download-Android%20APK-F48FB1?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Cma-13/memory-match/releases/latest)

</div>

## About

I built this game step by step to learn how mobile apps are made, starting from zero mobile experience.
It started as a single screen with two cards and grew into a small, complete game that can be installed on an Android phone.

The goal of the project was learning, not building a big game. It covers the core parts of a mobile app: screens and navigation, state, animations, sound, saving data on the phone, app icons and building an installable APK.

## 📲 Download

1. Open the **[latest release](https://github.com/Cma-13/memory-match/releases/latest)** on your Android phone.
2. Download the `.apk` file under **Assets** and open it.
3. Allow installing apps from your browser when Android asks.
4. If Google Play Protect shows a warning, tap **More details → Install anyway** (it shows this for any app that isn't from the Play Store).

## 🎮 How to play

1. Pick a level: **Easy** (8 cards), **Medium** (12 cards) or **Hard** (16 cards).
2. Tap two cards to flip them.
3. If the animals match, they stay open. If not, they flip back.
4. Find all the pairs in as few moves as you can!

**Scoring:** 100 points per pair, +50 for each pair in a row (combo), −10 for a wrong pair, and a time bonus for finishing quickly. You get 1 to 3 stars depending on how many moves you needed.

## ✨ Features

- 3 difficulty levels with random animals each round
- Flip, match and wrong-pair animations
- Score, combos, moves, timer and a 1–3 star rating
- Sound effects and vibration
- Best score per level and 8 small achievements, saved on the phone
- Custom app icon and splash screen

## 📚 What I learned

- Building screens with React Native components and Flexbox layouts
- Managing game state with `useState`, `useEffect` and `useRef`
- Splitting code into components, data, game logic and helper files
- Moving between screens with Expo Router
- Animations with the `Animated` API (and fixing an animation bug that only appeared on Android)
- Timers, and cancelling them safely so they don't cause bugs
- Saving data on the phone with AsyncStorage
- Playing sounds and vibration with expo-audio and expo-haptics
- Setting up the app name, icon and splash screen
- Building an installable APK with EAS Build
- Testing on a real phone and debugging device-specific problems

## 🛠️ Tech stack

React Native · Expo (Expo Router) · TypeScript · AsyncStorage · expo-audio · expo-haptics · EAS Build

## 🚀 Run it locally

```bash
git clone https://github.com/Cma-13/memory-match.git
cd memory-match
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your Android phone.

To build your own APK (needs a free Expo account):

```bash
npm install -g eas-cli
eas login
eas build -p android --profile preview
```

## 🎨 Credits

- Card art, app icon and sound effects were made for this project.
- Font: [Fredoka](https://fonts.google.com/specimen/Fredoka) (SIL Open Font License).
- Icons: [Material Community Icons](https://pictogrammers.com/library/mdi/) via `@expo/vector-icons`.

## 👩‍💻 Author

**Seema Singdan**
[Portfolio](https://seemasingdan.com.np) · [GitHub](https://github.com/Cma-13)
