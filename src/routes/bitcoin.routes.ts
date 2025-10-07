import { Router } from 'express';
import bitcoinController from '../controllers/bitcoin.controller';

const router = Router();

/**
 * @swagger
 * /api/bitcoin/{address}:
 *   get:
 *     summary: Obtenir le solde d'une adresse Bitcoin (Testnet)
 *     tags: [Bitcoin]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse Bitcoin testnet (commence par tb1)
 *         example: tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v
 *     responses:
 *       200:
 *         description: Solde Bitcoin récupéré avec succès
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
 *                     address:
 *                       type: string
 *                     balance:
 *                       type: number
 *                     balanceSatoshis:
 *                       type: number
 *                     currency:
 *                       type: string
 *                     network:
 *                       type: string
 *                     transactions:
 *                       type: object
 *                     explorer:
 *                       type: string
 *       400:
 *         description: Adresse invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/:address', bitcoinController.getBitcoinBalance);

/**
 * @swagger
 * /api/bitcoin/{address}/transactions:
 *   get:
 *     summary: Obtenir les transactions d'une adresse Bitcoin
 *     tags: [Bitcoin]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse Bitcoin testnet
 *         example: tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v
 *     responses:
 *       200:
 *         description: Transactions récupérées avec succès
 *       400:
 *         description: Adresse invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/:address/transactions', bitcoinController.getBitcoinTransactions);

export default router;
