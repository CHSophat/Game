import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Mission } from "../entities/Mission";
import { Player } from "../entities/Player";
import { MatchHistory } from "../entities/MatchHistory";
import { AuthedRequest } from "../middleware/auth";

export async function listMissions(_req: Request, res: Response) {
  const repo = AppDataSource.getRepository(Mission);
  let missions = await repo.find({ order: { difficulty: "ASC" } });
  if (missions.length === 0) {
    missions = await seedMissions();
  }
  res.json(missions);
}

export async function completeMission(req: AuthedRequest, res: Response) {
  const { missionId, victory, kills, durationSeconds, score } = req.body || {};
  const missionRepo = AppDataSource.getRepository(Mission);
  const playerRepo = AppDataSource.getRepository(Player);
  const historyRepo = AppDataSource.getRepository(MatchHistory);

  const mission = await missionRepo.findOne({ where: { id: missionId } });
  if (!mission) return res.status(404).json({ error: "Mission not found" });

  const player = await playerRepo.findOne({ where: { id: req.user!.id } });
  if (!player) return res.status(404).json({ error: "Player not found" });

  if (victory) {
    player.coins += mission.rewardCoins;
    player.xp += mission.rewardXp;
    player.level = 1 + Math.floor(player.xp / 500);
  }
  await playerRepo.save(player);

  const history = historyRepo.create({
    player,
    mode: "mission",
    victory: !!victory,
    kills: kills || 0,
    deaths: 0,
    score: score || 0,
    durationSeconds: durationSeconds || 0,
  });
  await historyRepo.save(history);

  res.json({ ok: true, player: { coins: player.coins, xp: player.xp, level: player.level } });
}

async function seedMissions() {
  const repo = AppDataSource.getRepository(Mission);
  const data = [
    { name: "Coastal Strike", description: "Destroy enemy base over the ocean.", objective: "destroy_base", difficulty: 1, rewardCoins: 200, rewardXp: 100, mapName: "ocean" },
    { name: "Desert Patrol", description: "Protect ally bomber across the desert.", objective: "protect_ally", difficulty: 2, rewardCoins: 300, rewardXp: 150, mapName: "desert" },
    { name: "Frozen Skies", description: "Survive 5 minutes in a snowstorm.", objective: "survive", difficulty: 2, rewardCoins: 250, rewardXp: 120, mapName: "snow" },
    { name: "City Inferno", description: "Defend the city from bombers.", objective: "destroy_base", difficulty: 3, rewardCoins: 400, rewardXp: 200, mapName: "city" },
    { name: "Night Hunter", description: "Defeat the night boss.", objective: "defeat_boss", difficulty: 4, rewardCoins: 800, rewardXp: 400, mapName: "nightsky" },
  ];
  return repo.save(data.map((d) => repo.create(d)));
}
