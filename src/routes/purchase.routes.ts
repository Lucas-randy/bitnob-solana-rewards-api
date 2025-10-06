import { Router } from 'express';
import { body } from 'express-validator';
import purchaseController from '../controllers/purchase.controller';

const router = Router();

/**
 * @swagger
 * /api/purchases:
 *   post:
 *     summary: Créer un achat BTC avec récompense
 *     tags: [Purchases]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - buyerWalletAddress
 *               - amount
 *             properties:
 *               buyerWalletAddress:
 *                 type: string
 *                 description: Adresse du portefeuille Solana de l'acheteur
 *                 example: "6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt"
 *               amount:
 *                 type: number
 *                 description: Montant en USD (ou autre devise) à dépenser
 *                 example: 10
 *                 minimum: 1
 *               currency:
 *                 type: string
 *                 description: Devise pour l'achat (USD, EUR, NGN, etc.)
 *                 example: "USD"
 *                 default: "USD"
 *     responses:
 *       201:
 *         description: Achat réussi avec récompense distribuée
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 transactionId:
 *                   type: string
 *                 purchaseDetails:
 *                   type: object
 *                 reward:
 *                   type: object
 *                 message:
 *                   type: string
 *       400:
 *         description: Données invalides
 *       500:
 *         description: Erreur serveur
 */
router.post(
  '/',
  [
    body('buyerWalletAddress')
      .notEmpty()
      .withMessage('L\'adresse du portefeuille est requise')
      .isString()
      .withMessage('L\'adresse doit être une chaîne de caractères'),
    body('amount')
      .notEmpty()
      .withMessage('Le montant est requis')
      .isFloat({ min: 1 })
      .withMessage('Le montant doit être supérieur ou égal à 1'),
    body('currency')
      .optional()
      .isString()
      .withMessage('La devise doit être une chaîne de caractères'),
  ],
  purchaseController.createPurchase
);

export default router;
