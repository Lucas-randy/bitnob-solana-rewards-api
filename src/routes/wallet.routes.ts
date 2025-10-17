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

/**
 * @swagger
 * /api/wallets/usdc/{address}:
 *   get:
 *     summary: Obtenir le solde USDC d'un portefeuille Solana
 *     tags: [Wallets]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse du portefeuille Solana
 *         example: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
 *     responses:
 *       200:
 *         description: Solde USDC du portefeuille
 *       400:
 *         description: Adresse invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/usdc/:address', walletController.getUSDCBalance);

/**
 * @swagger
 * /api/wallets/all-balances/{address}:
 *   get:
 *     summary: Obtenir tous les soldes (SOL + USDC) d'un portefeuille Solana
 *     tags: [Wallets]
 *     parameters:
 *       - in: path
 *         name: address
 *         required: true
 *         schema:
 *           type: string
 *         description: Adresse du portefeuille Solana
 *         example: 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
 *     responses:
 *       200:
 *         description: Tous les soldes du portefeuille
 *       400:
 *         description: Adresse invalide
 *       500:
 *         description: Erreur serveur
 */
router.get('/all-balances/:address', walletController.getAllBalances);

export default router;
