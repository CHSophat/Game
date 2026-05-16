import type { EnemyKind } from "../types/Enemy";

export interface SurvivalConfig {
  map: string;
  baseSpawnInterval: number; // seconds
  rampPerMinute: number;     // multiplier applied to spawn rate per minute
  enemyMix: EnemyKind[];
}

export const DEFAULT_SURVIVAL: SurvivalConfig = {
  map: "ocean",
  baseSpawnInterval: 2.0,
  rampPerMinute: 0.85,
  enemyMix: ["small", "small", "fast", "bomber"],
};

export function spawnIntervalFor(cfg: SurvivalConfig, elapsedSec: number): number {
  const minutes = elapsedSec / 60;
  return Math.max(0.4, cfg.baseSpawnInterval * Math.pow(cfg.rampPerMinute, minutes));
}
