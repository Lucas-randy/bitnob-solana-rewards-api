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
 *         example: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
 *     responses:
 *       200:
 *         description: Liste des récompenses
 *       500:
 *         description: Erreur serveur
 */
router.get('/buyer/:walletAddress', rewardController.getRewardsByBuyer);

/**
 * @swagger
 * /api/rewards/cashback/{walletAddress}:
 *   get:
 *     summary: Obtenir le montant total de cashback pour un acheteur
 *     tags: [Rewards]
 *     parameters:
 *       - in: path
 *         name: walletAddress
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse du portefeuille Solana
 *         example: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
 *     responses:
 *       200:
 *         description: Statistiques de cashback
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     walletAddress:
 *                       type: string
 *                     totalCashbackUSD:
 *                       type: number
 *                     totalCashbackSOL:
 *                       type: number
 *                     totalPurchases:
 *                       type: number
 *                     completedRewards:
 *                       type: number
 *                     pendingRewards:
 *                       type: number
 *                     failedRewards:
 *                       type: number
 *       500:
 *         description: Erreur serveur
 */
router.get('/cashback/:walletAddress', rewardController.getTotalCashback);

/**
 * @swagger
 * /api/rewards/stats/global:
 *   get:
 *     summary: Obtenir les statistiques globales de cashback
 *     tags: [Rewards]
 *     responses:
 *       200:
 *         description: Statistiques globales
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: object
 *                   properties:
 *                     totalCashbackDistributed:
 *                       type: number
 *                     totalUsers:
 *                       type: number
 *                     totalRewards:
 *                       type: number
 *                     completedRewards:
 *                       type: number
 *       500:
 *         description: Erreur serveur
 */
router.get('/stats/global', rewardController.getGlobalCashbackStats);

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
