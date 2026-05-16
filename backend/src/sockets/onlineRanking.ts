import { Server } from "socket.io";
import { AppDataSource } from "../data-source";
import { Score } from "../entities/Score";

// Periodically broadcast top-10 leaderboard updates to subscribed clients.
export function registerRankingSocket(io: Server) {
  const ns = io.of("/ranking");

  ns.on("connection", async (socket) => {
    socket.emit("ranking:snapshot", await topTen());
  });

  setInterval(async () => {
    if (ns.sockets.size === 0) return;
    ns.emit("ranking:snapshot", await topTen());
  }, 10_000).unref?.();
}

async function topTen() {
  if (!AppDataSource.isInitialized) return [];
  const rows = await AppDataSource.getRepository(Score)
    .createQueryBuilder("s")
    .leftJoinAndSelect("s.player", "p")
    .orderBy("s.points", "DESC")
    .limit(10)
    .getMany();
  return rows.map((r) => ({
    username: r.player.username,
    points: r.points,
    mode: r.mode,
  }));
}
