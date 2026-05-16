import { Response } from "express";
import { AppDataSource } from "../data-source";
import { Player } from "../entities/Player";
import { DailyReward } from "../entities/DailyReward";
import { AuthedRequest } from "../middleware/auth";

function today(): string {
  return new Date().toISOString().slice(0, 10);
}

function yesterday(): string {
  const d = new Date(); d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
}

export async function claimDaily(req: AuthedRequest, res: Response) {
  const playerRepo = AppDataSource.getRepository(Player);
  const rewardRepo = AppDataSource.getRepository(DailyReward);

  const player = await playerRepo.findOne({ where: { id: req.user!.id } });
  if (!player) return res.status(404).json({ error: "Player not found" });

  const claimed = await rewardRepo.findOne({
    where: { player: { id: player.id } as any, claimDate: today() },
  });
  if (claimed) return res.status(409).json({ error: "Already claimed today" });

  const lastDay = await rewardRepo.findOne({
    where: { player: { id: player.id } as any },
    order: { claimDate: "DESC" },
  });
  const streakDay =
    lastDay && lastDay.claimDate === yesterday() ? lastDay.streakDay + 1 : 1;

  const coins = 50 + Math.min(streakDay, 7) * 25;
  const xp = 20 + Math.min(streakDay, 7) * 10;

  player.coins += coins;
  player.xp += xp;
  const reward = rewardRepo.create({ player, claimDate: today(), coins, xp, streakDay });

  await AppDataSource.transaction(async (tx) => {
    await tx.save(player);
    await tx.save(reward);
  });

  res.json({ ok: true, reward, totals: { coins: player.coins, xp: player.xp } });
}
