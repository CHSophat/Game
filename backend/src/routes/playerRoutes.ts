import { Router } from "express";
import { authMiddleware } from "../middleware/auth";
import { me, selectJet } from "../controllers/playerController";

const router = Router();
router.use(authMiddleware);

/**
 * @openapi
 * /players/me:
 *   get:
 *     tags: [Players]
 *     summary: Fetch the authenticated player's profile
 *     security: [{ bearerAuth: [] }]
 *     responses:
 *       200:
 *         description: Player profile
 *         content:
 *           application/json:
 *             schema: { $ref: '#/components/schemas/Player' }
 *       401: { description: Unauthorized, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 *       404: { description: Not found, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.get("/me", me);

/**
 * @openapi
 * /players/select-jet:
 *   post:
 *     tags: [Players]
 *     summary: Switch the active jet for the authenticated player
 *     security: [{ bearerAuth: [] }]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema: { $ref: '#/components/schemas/SelectJetBody' }
 *     responses:
 *       200:
 *         description: Selection updated
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 ok: { type: boolean }
 *                 selectedJet: { type: string }
 *       403: { description: Jet not unlocked, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 *       404: { description: Player not found, content: { application/json: { schema: { $ref: '#/components/schemas/Error' } } } }
 */
router.post("/select-jet", selectJet);

export default router;
