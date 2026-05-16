import { create } from "zustand";

export interface PlayerProfile {
  id: string;
  username: string;
  email?: string;
  coins: number;
  xp: number;
  level: number;
  unlockedJets: string[];
  selectedJet: string;
}

interface PlayerState {
  token: string | null;
  profile: PlayerProfile | null;
  setAuth: (token: string, profile: PlayerProfile) => void;
  setProfile: (p: PlayerProfile) => void;
  clear: () => void;
}

export const usePlayerStore = create<PlayerState>((set) => ({
  token: typeof localStorage !== "undefined" ? localStorage.getItem("aag_token") : null,
  profile: null,
  setAuth: (token, profile) => {
    localStorage.setItem("aag_token", token);
    set({ token, profile });
  },
  setProfile: (profile) => set({ profile }),
  clear: () => {
    localStorage.removeItem("aag_token");
    set({ token: null, profile: null });
  },
}));
