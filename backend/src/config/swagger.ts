import path from "path";
import swaggerJsdoc from "swagger-jsdoc";

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: "3.0.3",
    info: {
      title: "Airplane Attack Game API",
      version: "1.0.0",
      description:
        "REST + Socket.io backend for the Airplane Attack Game. " +
        "All routes are mounted under /api. WebSocket gameplay events use path /ws.",
      contact: { name: "Airplane Attack Game" },
    },
    servers: [
      { url: "/api", description: "Same-origin (via nginx)" },
      { url: "http://localhost:4000/api", description: "Backend dev server" },
    ],
    tags: [
      { name: "Auth", description: "Register and log in" },
      { name: "Players", description: "Profile and jet selection" },
      { name: "Leaderboard", description: "Top scores" },
      { name: "Upgrades", description: "Per-jet upgrade tree" },
      { name: "Missions", description: "Mission catalog and completion" },
      { name: "Rewards", description: "Daily login rewards" },
      { name: "System", description: "Health and meta" },
    ],
    components: {
      securitySchemes: {
        bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
      },
      schemas: {
        Error: {
          type: "object",
          properties: { error: { type: "string" } },
          required: ["error"],
        },
        Player: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            username: { type: "string" },
            email: { type: "string", format: "email" },
            coins: { type: "integer" },
            xp: { type: "integer" },
            level: { type: "integer" },
            unlockedJets: { type: "array", items: { type: "string" } },
            selectedJet: { type: "string" },
            createdAt: { type: "string", format: "date-time" },
            updatedAt: { type: "string", format: "date-time" },
          },
        },
        AuthResponse: {
          type: "object",
          properties: {
            token: { type: "string" },
            player: { $ref: "#/components/schemas/Player" },
          },
          required: ["token", "player"],
        },
        RegisterBody: {
          type: "object",
          required: ["username", "email", "password"],
          properties: {
            username: { type: "string", minLength: 3, maxLength: 32 },
            email: { type: "string", format: "email" },
            password: { type: "string", minLength: 6 },
          },
        },
        LoginBody: {
          type: "object",
          required: ["username", "password"],
          properties: {
            username: { type: "string" },
            password: { type: "string" },
          },
        },
        SelectJetBody: {
          type: "object",
          required: ["jetName"],
          properties: {
            jetName: { type: "string", enum: ["F-16", "F-22", "Su-57", "Stealth"] },
          },
        },
        ScoreRow: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            points: { type: "integer" },
            kills: { type: "integer" },
            mode: { type: "string", enum: ["mission", "survival", "pvp", "team"] },
            survivedSeconds: { type: "integer" },
            createdAt: { type: "string", format: "date-time" },
            player: {
              type: "object",
              properties: {
                id: { type: "string", format: "uuid" },
                username: { type: "string" },
                level: { type: "integer" },
              },
            },
          },
        },
        SubmitScoreBody: {
          type: "object",
          required: ["points"],
          properties: {
            points: { type: "integer", minimum: 0 },
            mode: { type: "string", enum: ["mission", "survival", "pvp", "team"] },
            kills: { type: "integer", minimum: 0 },
            survivedSeconds: { type: "integer", minimum: 0 },
          },
        },
        Upgrade: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            jetName: { type: "string" },
            type: { type: "string", enum: ["engine", "armor", "missile", "fuel", "radar"] },
            level: { type: "integer", minimum: 1, maximum: 10 },
          },
        },
        PurchaseUpgradeBody: {
          type: "object",
          required: ["jetName", "type"],
          properties: {
            jetName: { type: "string" },
            type: { type: "string", enum: ["engine", "armor", "missile", "fuel", "radar"] },
          },
        },
        Mission: {
          type: "object",
          properties: {
            id: { type: "string", format: "uuid" },
            name: { type: "string" },
            description: { type: "string" },
            objective: {
              type: "string",
              enum: ["destroy_base", "protect_ally", "survive", "defeat_boss"],
            },
            difficulty: { type: "integer" },
            rewardCoins: { type: "integer" },
            rewardXp: { type: "integer" },
            mapName: { type: "string" },
          },
        },
        CompleteMissionBody: {
          type: "object",
          required: ["missionId", "victory"],
          properties: {
            missionId: { type: "string", format: "uuid" },
            victory: { type: "boolean" },
            kills: { type: "integer", minimum: 0 },
            durationSeconds: { type: "integer", minimum: 0 },
            score: { type: "integer", minimum: 0 },
          },
        },
        DailyRewardResponse: {
          type: "object",
          properties: {
            ok: { type: "boolean" },
            reward: {
              type: "object",
              properties: {
                claimDate: { type: "string", format: "date" },
                coins: { type: "integer" },
                xp: { type: "integer" },
                streakDay: { type: "integer" },
              },
            },
            totals: {
              type: "object",
              properties: {
                coins: { type: "integer" },
                xp: { type: "integer" },
              },
            },
          },
        },
      },
    },
  },
  // Pick up JSDoc blocks from routes + controllers, in both source and built tree.
  apis: [
    path.join(__dirname, "../routes/*.ts"),
    path.join(__dirname, "../routes/*.js"),
    path.join(__dirname, "../controllers/*.ts"),
    path.join(__dirname, "../controllers/*.js"),
  ],
};

export const swaggerSpec = swaggerJsdoc(options);
