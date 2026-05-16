import type { EnemyKind } from "../types/Enemy";

export interface MissionObjective {
  kind: "destroy_base" | "protect_ally" | "survive" | "defeat_boss";
  target: number;   // seconds to survive, kills required, etc.
  description: string;
}

export interface MissionConfig {
  id: string;
  name: string;
  map: string;
  objective: MissionObjective;
  enemyMix: EnemyKind[];
  spawnIntervalSec: number;
  boss: boolean;
}

export const DEFAULT_MISSIONS: MissionConfig[] = [
  {
    id: "m1", name: "Coastal Strike", map: "ocean",
    objective: { kind: "destroy_base", target: 20, description: "Destroy 20 enemy units." },
    enemyMix: ["small", "small", "fast"], spawnIntervalSec: 2.5, boss: false,
  },
  {
    id: "m2", name: "Desert Patrol", map: "desert",
    objective: { kind: "protect_ally", target: 120, description: "Escort the ally bomber for 2 minutes." },
    enemyMix: ["small", "fast", "bomber"], spawnIntervalSec: 3, boss: false,
  },
  {
    id: "m3", name: "Frozen Skies", map: "snow",
    objective: { kind: "survive", target: 300, description: "Survive 5 minutes." },
    enemyMix: ["small", "fast"], spawnIntervalSec: 1.8, boss: false,
  },
  {
    id: "m4", name: "Night Hunter", map: "nightsky",
    objective: { kind: "defeat_boss", target: 1, description: "Defeat the night boss." },
    enemyMix: ["small", "fast"], spawnIntervalSec: 4, boss: true,
  },
];
