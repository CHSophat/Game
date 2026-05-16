import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { topScores, submitScore } from "../controllers/leaderboardController";

const router = Router();

/**
 * @openapi
 * /leaderboard:
 *   get:
 *     tags: [Leaderboard]
 *     summary: Top scores (optionally filtered by mode)
 *     parameters:
 *       - in: query
 *         name: mode
 *         schema: { type: string, enum: [mission, survival, pvp, team] }
 *         description: Filter to a specific game mode
 *       - in: query
 *         name: limit
 *         schema: { type: integer, minimum: 1, maximum: 200, default: 50 }
 *     responses:
 *       200:
 *         description: Score rows in descending point order
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/ScoreRow' }
 */
router.get("/", topScores);

/**
 * @openapi
 * /leaderboard:
 *   post:
 *     tags: [Leaderboard]
 *     summary: Submit a finished match's score
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SubmitScoreBody' }
 *     responses:
 *       201:
 *         description: Score recorded
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean }
 *                 id: { type: string, format: uuid }
 *       400: { description: Missing points, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 *       401: { description: Unauthorized, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.post("/", authMiddleware, submitScore);

export default router;
