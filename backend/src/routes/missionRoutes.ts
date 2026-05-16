import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { listMissions, completeMission } from "../controllers/missionController";
import { claimDaily } from "../controllers/rewardController";

const router = Router();

/**
 * @openapi
 * /missions:
 *   get:
 *     tags: [Missions]
 *     summary: List all available missions (seeded on first call)
 *     responses:
 *       200:
 *         description: Mission catalog sorted by difficulty
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Mission' }
 */
router.get("/", listMissions);

/**
 * @openapi
 * /missions/complete:
 *   post:
 *     tags: [Missions]
 *     summary: Report mission completion; grants rewards on victory
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/CompleteMissionBody' }
 *     responses:
 *       200:
 *         description: Result + updated player totals
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean }
 *                 player:
 *                   type: object
 *                   properties:
 *                     coins: { type: integer }
 *                     xp: { type: integer }
 *                     level: { type: integer }
 *       404: { description: Mission or player not found, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.post("/complete", authMiddleware, completeMission);

/**
 * @openapi
 * /missions/daily-reward:
 *   post:
 *     tags: [Rewards]
 *     summary: Claim today's daily reward; bonus scales with login streak
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Reward claimed
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/DailyRewardResponse' }
 *       409: { description: Already claimed today, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.post("/daily-reward", authMiddleware, claimDaily);

export default router;
