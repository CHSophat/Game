import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import http from "http";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { Server as SocketServer } from "socket.io";

import { AppDataSource } from "./data-source";
import { swaggerSpec } from "./config/swagger";
import authRoutes from "./routes/authRoutes";
import playerRoutes from "./routes/playerRoutes";
import leaderboardRoutes from "./routes/leaderboardRoutes";
import upgradeRoutes from "./routes/upgradeRoutes";
import missionRoutes from "./routes/missionRoutes";
import { errorHandler } from "./middleware/errorHandler";
import { registerGameSocket } from "./sockets/gameSocket";
import { registerRankingSocket } from "./sockets/onlineRanking";

async function main() {
  await AppDataSource.initialize();
  console.log("[db] connected");

  const app = express();
  app.use(express.json({ limit: "1mb" }));
  app.use(
    cors({
      origin: (process.env.CORS_ORIGIN || "*").split(","),
      credentials: true,
    })
  );

  /**
   * @openapi
   * /health:
   *   get:
   *     tags: [System]
   *     summary: Liveness probe
   *     responses:
   *       200:
   *         description: Service is up
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 ok: { type: boolean }
   */
  app.get("/api/health", (_req: Request, res: Response) => res.json({ ok: true }));

  // OpenAPI raw spec + Swagger UI
  app.get("/api/docs.json", (_req: Request, res: Response) => res.json(swaggerSpec));
  app.use(
    "/api/docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
      customSiteTitle: "Airplane Attack API",
      swaggerOptions: { persistAuthorization: true },
    })
  );

  app.use("/api/auth", authRoutes);
  app.use("/api/players", playerRoutes);
  app.use("/api/leaderboard", leaderboardRoutes);
  app.use("/api/upgrades", upgradeRoutes);
  app.use("/api/missions", missionRoutes);

  app.use(errorHandler);

  const server = http.createServer(app);
  const io = new SocketServer(server, {
    path: "/ws",
    cors: { origin: (process.env.CORS_ORIGIN || "*").split(",") },
  });
  registerGameSocket(io);
  registerRankingSocket(io);

  const port = Number(process.env.PORT || 4000);
  server.listen(port, () => {
    console.log(`[http] listening on :${port}`);
    console.log(`[docs] http://localhost:${port}/api/docs`);
  });
}

main().catch((err) => {
  console.error("[fatal]", err);
  process.exit(1);
});
