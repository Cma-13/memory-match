import { useAudioPlayer, type AudioPlayer } from "expo-audio";
import * as Haptics from "expo-haptics";

// Sounds + vibration for the game, all in one place
export function useGameFeedback() {
  // Load the 4 sounds (once, when the screen opens)
  const flipSound = useAudioPlayer(require("../../assets/sounds/flip.wav"));
  const matchSound = useAudioPlayer(require("../../assets/sounds/match.wav"));
  const wrongSound = useAudioPlayer(require("../../assets/sounds/wrong.wav"));
  const winSound = useAudioPlayer(require("../../assets/sounds/win.wav"));

  // Rewind a sound to the start and play it
  function play(player: AudioPlayer) {
    player.seekTo(0);
    player.play();
  }

  return {
    // A card was flipped: swish + light tap
    flip: () => {
      play(flipSound);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    },
    // A pair was found: chime + success vibration
    match: () => {
      play(matchSound);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    // Wrong pair: low buzz + error vibration
    wrong: () => {
      play(wrongSound);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    },
    // Last pair found: fanfare + success vibration
    win: () => {
      play(winSound);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
  };
}
