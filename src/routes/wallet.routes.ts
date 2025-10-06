import { Router } from 'express';
import walletController from '../controllers/wallet.controller';

const router = Router();

/**
 * @swagger
 * /api/wallets/solana/{address}:
 *   get:
 *     summary: Obtenir le solde d'un portefeuille Solana
 *     tags: [Wallets]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse du portefeuille Solana
 *     responses:
 *       200:
 *         description: Solde du portefeuille
 *       400:
 *         description: Adresse invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/solana/:address', walletController.getSolanaBalance);

/**
 * @swagger
 * /api/wallets/bitnob:
 *   get:
 *     summary: Obtenir le solde du portefeuille Bitnob
 *     tags: [Wallets]
 *     responses:
 *       200:
 *         description: Solde du portefeuille Bitnob
 *       500:
 *         description: Erreur serveur
 */
router.get('/bitnob', walletController.getBitnobBalance);

/**
 * @swagger
 * /api/wallets/btc-rate:
 *   get:
 *     summary: Obtenir le taux de change BTC
 *     tags: [Wallets]
 *     parameters:
 *       - in: query
 *         name: currency
 *         schema:
 *           type: string
 *           default: USD
 *         description: Devise (USD, EUR, NGN, etc.)
 *     responses:
 *       200:
 *         description: Taux de change BTC
 *       500:
 *         description: Erreur serveur
 */
router.get('/btc-rate', walletController.getBTCRate);

export default router;
