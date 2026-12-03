import { createAudioPlayer, setAudioModeAsync } from "expo-audio";

// Audio players are created only when needed
let players = null;

const getPlayers = () => {
  if (!players) {
    players = {
      click: createAudioPlayer(require("../../../assets/sounds/click.wav")),

      gamebg: createAudioPlayer(
        require("../../../assets/sounds/gamebgsound.mp3"),
      ),

      win:createAudioPlayer(
        require("../../../assets/sounds/winning.wav")
      ),

      coins: createAudioPlayer(require("../../../assets/sounds/winning.wav")),

      wrong: createAudioPlayer(require("../../../assets/sounds/wrong.wav")),

      gavel: createAudioPlayer(require("../../../assets/sounds/gavel.mp3")),

      background: createAudioPlayer(
        require("../../../assets/sounds/casino-bg.mp3"),
      ),

      buttonclick:createAudioPlayer(
        require("../../../assets/sounds/allbuttonclick.mp3")
      ),

      startauction: createAudioPlayer(
        require("../../../assets/sounds/startauction.wav")
      ),

      leavebutton: createAudioPlayer(
        require("../../../assets/sounds/leavebutton.mp3")
      ),

      paperclick:createAudioPlayer(
        require("../../../assets/sounds/paperclick.wav")
      ),
    };
  }

  return players;
};

let soundEnabled = true;
let musicEnabled = true;
let audioInitialized = false;

// Initialize audio
export const initializeSounds = async () => {
  if (audioInitialized) return;

  try {
    await setAudioModeAsync({
      playsInSilentMode: true,
      interruptionMode: "mixWithOthers",
    });

    const audioPlayers = getPlayers();

    audioPlayers.background.loop = true;
    audioPlayers.background.volume = 0.01;

    audioPlayers.gamebg.loop = true;
    audioPlayers.gamebg.volume = 0.03;

    audioInitialized = true;
  } catch (error) {
    console.log("Audio initialization error:", error);
    throw error;
  }
};

// Game screen background music
export const playGameBackground = async () => {
  if (!musicEnabled) return;

  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    audioPlayers.gamebg.volume = 0.03;
    audioPlayers.gamebg.play();
  } catch (error) {
    console.log("Game background error:", error);
  }
};

// Stop game background music
export const stopGameBackground = async () => {
  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    audioPlayers.gamebg.pause();
    await audioPlayers.gamebg.seekTo(0);
  } catch (error) {
    console.log("Game background stop error:", error);
  }
};

// Play sound effects
export const playSound = async (name) => {
  if (!soundEnabled) return;

  try {
    await initializeSounds();

    const audioPlayers = getPlayers();
    const player = audioPlayers[name];

    if (!player || name === "background" || name === "gamebg") {
      return;
    }

    player.pause();
    await player.seekTo(0);
    player.play();
  } catch (error) {
    console.log(`Sound error (${name}):`, error);
  }
};

// Main background music
export const playBackgroundMusic = async () => {
  if (!musicEnabled) return;

  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    audioPlayers.background.volume = 0.01;
    audioPlayers.background.play();
  } catch (error) {
    console.log("Background music error:", error);
  }
};

// Stop main background music
export const stopBackgroundMusic = async () => {
  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    audioPlayers.background.pause();
    await audioPlayers.background.seekTo(0);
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
    stopGameBackground();
  }
};

// Switch to game music
export const switchToGameMusic = async () => {
  if (!musicEnabled) return;

  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    // Stop main app music
    audioPlayers.background.pause();
    await audioPlayers.background.seekTo(0);

    // Play game music
    audioPlayers.gamebg.volume = 0.03;
    audioPlayers.gamebg.play();
  } catch (error) {
    console.log("Game music switch error:", error);
  }
};

// Return to main app music
export const switchToMainMusic = async () => {
  try {
    await initializeSounds();

    const audioPlayers = getPlayers();

    // Stop game music
    audioPlayers.gamebg.pause();
    await audioPlayers.gamebg.seekTo(0);

    // Resume main music
    if (musicEnabled) {
      audioPlayers.background.volume = 0.01;
      audioPlayers.background.play();
    }
  } catch (error) {
    console.log("Main music switch error:", error);
  }
};
