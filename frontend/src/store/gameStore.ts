import { create } from "zustand";
import type { JetName } from "../types/Jet";

export type Screen = "menu" | "settings" | "leaderboard" | "jet-select" | "game" | "gameover";
export type GameMode = "mission" | "survival" | "pvp" | "team";

interface GameState {
  screen: Screen;
  mode: GameMode;
  selectedJet: JetName;
  selectedMap: string;
  soundOn: boolean;
  musicOn: boolean;
  paused: boolean;
  finalScore: number;
  setScreen: (s: Screen) => void;
  setMode: (m: GameMode) => void;
  setJet: (j: JetName) => void;
  setMap: (m: string) => void;
  setSoundOn: (v: boolean) => void;
  setMusicOn: (v: boolean) => void;
  setPaused: (v: boolean) => void;
  setFinalScore: (n: number) => void;
}

export const useGameStore = create<GameState>((set) => ({
  screen: "menu",
  mode: "survival",
  selectedJet: "F-16",
  selectedMap: "ocean",
  soundOn: true,
  musicOn: true,
  paused: false,
  finalScore: 0,
  setScreen: (screen) => set({ screen }),
  setMode: (mode) => set({ mode }),
  setJet: (selectedJet) => set({ selectedJet }),
  setMap: (selectedMap) => set({ selectedMap }),
  setSoundOn: (soundOn) => set({ soundOn }),
  setMusicOn: (musicOn) => set({ musicOn }),
  setPaused: (paused) => set({ paused }),
  setFinalScore: (finalScore) => set({ finalScore }),
}));
