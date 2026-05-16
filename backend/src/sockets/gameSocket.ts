import { Server, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { matchmaking } from "../services/matchmakingService";
import { validateDamage, computeScore } from "../services/gameLogicService";
import { rewardForKill, grantRewards } from "../services/rewardService";
import { getWeather } from "../services/weatherService";

type Authed = { playerId: string; username: string };

function authenticate(socket: Socket): Authed | null {
  const token = socket.handshake.auth?.token as string | undefined;
  if (!token) return null;
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "dev_secret") as any;
    return { playerId: payload.sub, username: payload.username };
  } catch {
    return null;
  }
}

export function registerGameSocket(io: Server) {
  io.on("connection", (socket: Socket) => {
    const auth = authenticate(socket);
    if (!auth) {
      socket.emit("error", { error: "Unauthorized" });
      socket.disconnect(true);
      return;
    }
    const { playerId, username } = auth;
    console.log(`[ws] connected ${username} (${playerId})`);

    socket.on("queue:join", ({ mode, jet }: { mode: "pvp" | "team"; jet: string }) => {
      const matched = matchmaking.enqueue(mode, {
        socketId: socket.id,
        playerId,
        username,
        jet,
      });
      if (matched) {
        const roomId = `${mode}-${Date.now()}`;
        matched.forEach((p) => {
          io.sockets.sockets.get(p.socketId)?.join(roomId);
        });
        io.to(roomId).emit("match:found", {
          roomId,
          mode,
          players: matched.map((p) => ({
            playerId: p.playerId,
            username: p.username,
            jet: p.jet,
          })),
          weather: getWeather(),
        });
      } else {
        socket.emit("queue:waiting", { mode });
      }
    });

    socket.on("queue:leave", () => matchmaking.dequeue(playerId));

    socket.on("state:update", (data: { roomId: string; state: any }) => {
      socket.to(data.roomId).emit("state:peer", { from: playerId, state: data.state });
    });

    socket.on("damage", async (ev: any) => {
      const amount = validateDamage(ev);
      io.to(ev.roomId).emit("damage:applied", { ...ev, amount });
    });

    socket.on("kill", async (ev: { weapon: string; victimId: string; roomId: string }) => {
      const r = rewardForKill(ev.weapon);
      await grantRewards(playerId, r.coins, r.xp).catch(() => null);
      io.to(ev.roomId).emit("kill:event", {
        killerId: playerId,
        victimId: ev.victimId,
        weapon: ev.weapon,
        ...r,
      });
    });

    socket.on("match:end", async (ev: {
      roomId: string;
      kills: number;
      survivedSeconds: number;
      victory: boolean;
    }) => {
      const score = computeScore(ev.kills, ev.survivedSeconds, ev.victory);
      io.to(ev.roomId).emit("match:result", { playerId, score, ...ev });
    });

    socket.on("disconnect", () => {
      matchmaking.dequeue(playerId);
      console.log(`[ws] disconnected ${username}`);
    });
  });
}
