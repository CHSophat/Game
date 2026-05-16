// Authoritative-ish helpers shared between sockets. Most physics happens
// client-side; the server validates outcomes (kill events, score deltas).

export interface DamageEvent {
  attackerId: string;
  victimId: string;
  weapon: "machinegun" | "missile" | "laser" | "bomb";
  amount: number;
}

const WEAPON_BASE_DAMAGE: Record<DamageEvent["weapon"], number> = {
  machinegun: 5,
  missile: 35,
  laser: 12,
  bomb: 60,
};

export function validateDamage(ev: DamageEvent): number {
  const base = WEAPON_BASE_DAMAGE[ev.weapon] ?? 0;
  return Math.min(ev.amount, base * 1.5);
}

export function computeScore(kills: number, survivedSeconds: number, victory: boolean): number {
  return kills * 100 + Math.floor(survivedSeconds * 2) + (victory ? 500 : 0);
}
