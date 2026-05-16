import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Score } from "../entities/Score";
import { AuthedRequest } from "../middleware/auth";

export async function topScores(req: Request, res: Response) {
  const mode = (req.query.mode as string) || undefined;
  const limit = Math.min(Number(req.query.limit || 50), 200);

  const qb = AppDataSource.getRepository(Score)
    .createQueryBuilder("s")
    .leftJoinAndSelect("s.player", "p")
    .orderBy("s.points", "DESC")
    .limit(limit);
  if (mode) qb.where("s.mode = :mode", { mode });

  const rows = await qb.getMany();
  res.json(
    rows.map((r) => ({
      id: r.id,
      points: r.points,
      kills: r.kills,
      mode: r.mode,
      survivedSeconds: r.survivedSeconds,
      createdAt: r.createdAt,
      player: { id: r.player.id, username: r.player.username, level: r.player.level },
    }))
  );
}

export async function submitScore(req: AuthedRequest, res: Response) {
  const { points, mode, kills, survivedSeconds } = req.body || {};
  if (typeof points !== "number") return res.status(400).json({ error: "points required" });
  const repo = AppDataSource.getRepository(Score);
  const score = repo.create({
    points,
    mode: mode || "survival",
    kills: kills || 0,
    survivedSeconds: survivedSeconds || 0,
    player: { id: req.user!.id } as any,
  });
  await repo.save(score);
  res.status(201).json({ ok: true, id: score.id });
}
