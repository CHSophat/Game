export type JetName = "F-16" | "F-22" | "Su-57" | "Stealth";

export interface Jet {
  name: JetName;
  speed: number;          // units / sec
  armor: number;          // hit points
  damage: number;         // base bullet damage
  missileCapacity: number;
  color: number;          // hex color for the placeholder model
  unlockCost: number;
  description: string;
}

export const JETS: Record<JetName, Jet> = {
  "F-16":    { name: "F-16",    speed: 40, armor: 100, damage: 8,  missileCapacity: 6, color: 0x9aa0a6, unlockCost: 0,    description: "Balanced multirole fighter." },
  "F-22":    { name: "F-22",    speed: 50, armor: 110, damage: 10, missileCapacity: 8, color: 0x4a90e2, unlockCost: 1500, description: "Air superiority, high speed." },
  "Su-57":   { name: "Su-57",   speed: 48, armor: 120, damage: 11, missileCapacity: 8, color: 0xe24a4a, unlockCost: 2000, description: "Heavy hitter with thrust vectoring." },
  "Stealth": { name: "Stealth", speed: 45, armor: 90,  damage: 14, missileCapacity: 4, color: 0x202020, unlockCost: 3500, description: "Low signature, glass cannon." },
};
