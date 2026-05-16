export type EnemyKind = "small" | "fast" | "bomber" | "boss";

export interface EnemyStats {
  kind: EnemyKind;
  hp: number;
  speed: number;
  damage: number;
  scoreReward: number;
  canShoot: boolean;
  canDodge: boolean;
}

export const ENEMY_STATS: Record<EnemyKind, EnemyStats> = {
  small:  { kind: "small",  hp: 20,  speed: 18, damage: 5,  scoreReward: 50,  canShoot: true,  canDodge: false },
  fast:   { kind: "fast",   hp: 15,  speed: 35, damage: 7,  scoreReward: 80,  canShoot: true,  canDodge: true  },
  bomber: { kind: "bomber", hp: 80,  speed: 12, damage: 15, scoreReward: 150, canShoot: true,  canDodge: false },
  boss:   { kind: "boss",   hp: 600, speed: 14, damage: 25, scoreReward: 1000, canShoot: true, canDodge: true },
};
