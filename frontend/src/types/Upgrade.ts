export type UpgradeType = "engine" | "armor" | "missile" | "fuel" | "radar";

export interface Upgrade {
  type: UpgradeType;
  level: number;
  jetName: string;
}

export const MAX_UPGRADE_LEVEL = 10;

export function upgradeCost(level: number) {
  return 100 * level * level;
}

export function upgradeMultiplier(level: number) {
  return 1 + (level - 1) * 0.12;
}
