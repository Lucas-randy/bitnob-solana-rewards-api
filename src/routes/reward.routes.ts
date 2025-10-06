import { Router } from 'express';
import rewardController from '../controllers/reward.controller';

const router = Router();

/**
 * @swagger
 * /api/rewards/{rewardId}:
 *   get:
 *     summary: Obtenir une récompense par ID
 *     tags: [Rewards]
 *     parameters:
 *       - in: path
 *         name: rewardId
 *         required: true
 *         schema:
 *           type: string
 *         description: ID de la récompense
 *     responses:
 *       200:
 *         description: Récompense trouvée
 *       404:
 *         description: Récompense non trouvée
 *       500:
 *         description: Erreur serveur
 */
router.get('/:rewardId', rewardController.getReward);

/**
 * @swagger
 * /api/rewards/buyer/{walletAddress}:
 *   get:
 *     summary: Obtenir toutes les récompenses d'un acheteur
 *     tags: [Rewards]
 *     parameters:
 *       - in: path
 *         name: walletAddress
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse du portefeuille Solana
 *     responses:
 *       200:
 *         description: Liste des récompenses
 *       500:
 *         description: Erreur serveur
 */
router.get('/buyer/:walletAddress', rewardController.getRewardsByBuyer);

/**
 * @swagger
 * /api/rewards:
 *   get:
 *     summary: Obtenir toutes les récompenses
 *     tags: [Rewards]
 *     responses:
 *       200:
 *         description: Liste de toutes les récompenses
 *       500:
 *         description: Erreur serveur
 */
router.get('/', rewardController.getAllRewards);

export default router;
