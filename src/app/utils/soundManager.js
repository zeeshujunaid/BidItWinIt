import { createAudioPlayer, setAudioModeAsync } from "expo-audio";

// Local game sounds
const players = {
  click: createAudioPlayer(require("../../../assets/sounds/click.wav")),

  gamebg: createAudioPlayer(require("../../../assets/sounds/gamebgsound.mp3")),

  coins: createAudioPlayer(require("../../../assets/sounds/winning.wav")),

  wrong: createAudioPlayer(require("../../../assets/sounds/wrong.wav")),

  gavel: createAudioPlayer(require("../../../assets/sounds/gavel.mp3")),

  background: createAudioPlayer(
    require("../../../assets/sounds/casino-bg.mp3"),
  ),
};

let soundEnabled = true;
let musicEnabled = true;
let audioInitialized = false;

// Initialize audio
// Initialize audio
export const initializeSounds = async () => {
  if (audioInitialized) return;

  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: "mixWithOthers",
    });

    players.background.loop = true;
    players.background.volume = 0.2;

    players.gamebg.loop = true;
    players.gamebg.volume = 0.08; // Very light background music

    audioInitialized = true;
  } catch (error) {
    console.log("Audio initialization error:", error);
  }
};

// Game screen background music
export const playGameBackground = async () => {
  if (!musicEnabled) return;

  try {
    await initializeSounds();

    players.gamebg.volume = 0.03;
    players.gamebg.play();
  } catch (error) {
    console.log("Game background error:", error);
  }
};

export const stopGameBackground = async () => {
  try {
    players.gamebg.pause();
    await players.gamebg.seekTo(0);
  } catch (error) {
    console.log("Game background stop error:", error);
  }
};

// Play sound effect
// Play sound effect
export const playSound = async (name) => {
  if (!soundEnabled) return;

  const player = players[name];

  if (!player || name === "background") return;

  try {
    await initializeSounds();

    player.pause();
    await player.seekTo(0);
    player.play();
  } catch (error) {
    console.log(`Sound error (${name}):`, error);
  }
};

// Background music
export const playBackgroundMusic = async () => {
  if (!musicEnabled) return;

  try {
    await initializeSounds();

    players.background.volume = 0.2;
    players.background.play();
  } catch (error) {
    console.log("Background music error:", error);
  }
};

// Stop background music
export const stopBackgroundMusic = async () => {
  try {
    players.background.pause();
    await players.background.seekTo(0);
  } catch (error) {
    console.log("Music stop error:", error);
  }
};

// Sound effects ON/OFF
export const setSoundEnabled = (enabled) => {
  soundEnabled = enabled;
};

// Background music ON/OFF
export const setMusicEnabled = (enabled) => {
  musicEnabled = enabled;

  if (enabled) {
    playBackgroundMusic();
  } else {
    stopBackgroundMusic();
  }
};
