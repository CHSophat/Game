import { AppDataSource } from "../data-source";
import { Player } from "../entities/Player";

export async function grantRewards(playerId: string, coins: number, xp: number) {
  const repo = AppDataSource.getRepository(Player);
  const player = await repo.findOne({ where: { id: playerId } });
  if (!player) return null;
  player.coins += coins;
  player.xp += xp;
  player.level = 1 + Math.floor(player.xp / 500);
  return repo.save(player);
}

export function rewardForKill(weapon: string): { coins: number; xp: number } {
  switch (weapon) {
    case "missile": return { coins: 25, xp: 15 };
    case "bomb": return { coins: 40, xp: 25 };
    case "laser": return { coins: 15, xp: 10 };
    default: return { coins: 10, xp: 5 };
  }
}
