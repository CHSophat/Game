import { create } from "zustand";
import type { Upgrade, UpgradeType } from "../types/Upgrade";

interface UpgradeState {
  upgrades: Upgrade[];
  setAll: (rows: Upgrade[]) => void;
  levelFor: (jetName: string, type: UpgradeType) => number;
}

export const useUpgradeStore = create<UpgradeState>((set, get) => ({
  upgrades: [],
  setAll: (upgrades) => set({ upgrades }),
  levelFor: (jetName, type) =>
    get().upgrades.find((u) => u.jetName === jetName && u.type === type)?.level ?? 1,
}));
