import { Response } from "express";
import { AppDataSource } from "../data-source";
import { Player } from "../entities/Player";
import { AuthedRequest } from "../middleware/auth";

export async function me(req: AuthedRequest, res: Response) {
  const repo = AppDataSource.getRepository(Player);
  const player = await repo.findOne({ where: { id: req.user!.id } });
  if (!player) return res.status(404).json({ error: "Not found" });
  const { passwordHash, ...safe } = player as any;
  res.json(safe);
}

export async function selectJet(req: AuthedRequest, res: Response) {
  const { jetName } = req.body || {};
  const repo = AppDataSource.getRepository(Player);
  const player = await repo.findOne({ where: { id: req.user!.id } });
  if (!player) return res.status(404).json({ error: "Not found" });
  if (!player.unlockedJets.includes(jetName)) {
    return res.status(403).json({ error: "Jet not unlocked" });
  }
  player.selectedJet = jetName;
  await repo.save(player);
  res.json({ ok: true, selectedJet: jetName });
}
