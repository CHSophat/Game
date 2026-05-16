import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../data-source";
import { Player } from "../entities/Player";
import { signToken } from "../middleware/auth";

export async function register(req: Request, res: Response) {
  const { username, email, password } = req.body || {};
  if (!username || !email || !password) {
    return res.status(400).json({ error: "username, email, password required" });
  }
  const repo = AppDataSource.getRepository(Player);
  const existing = await repo.findOne({ where: [{ username }, { email }] });
  if (existing) return res.status(409).json({ error: "User already exists" });

  const passwordHash = await bcrypt.hash(password, 10);
  const player = repo.create({ username, email, passwordHash, coins: 500, xp: 0 });
  await repo.save(player);
  const token = signToken(player.id, player.username);
  res.status(201).json({ token, player: sanitize(player) });
}

export async function login(req: Request, res: Response) {
  const { username, password } = req.body || {};
  const repo = AppDataSource.getRepository(Player);
  const player = await repo.findOne({ where: { username } });
  if (!player) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await bcrypt.compare(password, player.passwordHash);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = signToken(player.id, player.username);
  res.json({ token, player: sanitize(player) });
}

function sanitize(p: Player) {
  const { passwordHash, ...safe } = p as any;
  return safe;
}
