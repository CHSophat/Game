import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { listUpgrades, purchaseUpgrade } from "../controllers/upgradeController";

const router = Router();
router.use(authMiddleware);

/**
 * @openapi
 * /upgrades:
 *   get:
 *     tags: [Upgrades]
 *     summary: List all upgrades owned by the authenticated player
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Upgrade rows
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items: { $ref: '#/components/schemas/Upgrade' }
 */
router.get("/", listUpgrades);

/**
 * @openapi
 * /upgrades/purchase:
 *   post:
 *     tags: [Upgrades]
 *     summary: Buy a +1 upgrade level for a specific jet & type
 *     description: Cost grows as 100 * level^2. Player must have enough coins.
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/PurchaseUpgradeBody' }
 *     responses:
 *       200:
 *         description: Upgrade purchased
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean }
 *                 upgrade: { $ref: '#/components/schemas/Upgrade' }
 *                 coinsLeft: { type: integer }
 *                 cost: { type: integer }
 *       400: { description: Invalid type or max level reached, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 *       402: { description: Not enough coins, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 *       404: { description: Player not found, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.post("/purchase", purchaseUpgrade);

export default router;
