import { Response } from "express";
import { AppDataSource } from "../data-source";
import { Player } from "../entities/Player";
import { Upgrade } from "../entities/Upgrade";
import { AuthedRequest } from "../middleware/auth";

const UPGRADE_TYPES = ["engine", "armor", "missile", "fuel", "radar"] as const;
const MAX_LEVEL = 10;

function costFor(level: number) {
  return 100 * level * level;
}

export async function listUpgrades(req: AuthedRequest, res: Response) {
  const repo = AppDataSource.getRepository(Upgrade);
  const rows = await repo.find({ where: { player: { id: req.user!.id } as any } });
  res.json(rows);
}

export async function purchaseUpgrade(req: AuthedRequest, res: Response) {
  const { jetName, type } = req.body || {};
  if (!UPGRADE_TYPES.includes(type)) return res.status(400).json({ error: "Invalid type" });

  const playerRepo = AppDataSource.getRepository(Player);
  const upgradeRepo = AppDataSource.getRepository(Upgrade);
  const player = await playerRepo.findOne({ where: { id: req.user!.id } });
  if (!player) return res.status(404).json({ error: "Player not found" });

  let upgrade = await upgradeRepo.findOne({
    where: { player: { id: player.id } as any, jetName, type },
  });
  if (!upgrade) upgrade = upgradeRepo.create({ player, jetName, type, level: 1 });

  if (upgrade.level >= MAX_LEVEL) return res.status(400).json({ error: "Max level reached" });

  const cost = costFor(upgrade.level + 1);
  if (player.coins < cost) return res.status(402).json({ error: "Not enough coins" });

  player.coins -= cost;
  upgrade.level += 1;

  await AppDataSource.transaction(async (tx) => {
    await tx.save(player);
    await tx.save(upgrade);
  });

  res.json({ ok: true, upgrade, coinsLeft: player.coins, cost });
}
