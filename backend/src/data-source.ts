import "reflect-metadata";
import { DataSource } from "typeorm";
import { Player } from "./entities/Player";
import { Jet } from "./entities/Jet";
import { Score } from "./entities/Score";
import { Upgrade } from "./entities/Upgrade";
import { Mission } from "./entities/Mission";
import { MatchHistory } from "./entities/MatchHistory";
import { DailyReward } from "./entities/DailyReward";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USER || "aag",
  password: process.env.DB_PASS || "aag_pass",
  database: process.env.DB_NAME || "airplane_attack",
  synchronize: process.env.NODE_ENV !== "production",
  logging: false,
  entities: [Player, Jet, Score, Upgrade, Mission, MatchHistory, DailyReward],
  migrations: [__dirname + "/migrations/*.{ts,js}"],
});
