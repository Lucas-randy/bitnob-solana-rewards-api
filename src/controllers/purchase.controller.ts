import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import purchaseService from '../services/purchase.service';
import { PurchaseRequest } from '../types';

class PurchaseController {
  /**
   * Créer un achat BTC avec récompense
   */
  async createPurchase(req: Request, res: Response): Promise<void> {
    try {
      // Valider les données d'entrée
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        res.status(400).json({
          success: false,
          error: {
            code: 'VALIDATION_ERROR',
            message: 'Données invalides',
            details: errors.array(),
          },
        });
        return;
      }

      const purchaseRequest: PurchaseRequest = {
        buyerWalletAddress: req.body.buyerWalletAddress,
        amount: parseFloat(req.body.amount),
        currency: req.body.currency || 'USD',
      };

      const result = await purchaseService.processPurchase(purchaseRequest);

      res.status(201).json(result);
    } catch (error: any) {
      console.error('Erreur dans createPurchase:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'PURCHASE_ERROR',
          message: error.message || 'Erreur lors du traitement de l\'achat',
          details: error,
        },
      });
    }
  }

  /**
   * Obtenir le statut de santé de l'API
   */
  async healthCheck(req: Request, res: Response): Promise<void> {
    res.status(200).json({
      success: true,
      message: 'API opérationnelle',
      timestamp: new Date().toISOString(),
    });
  }
}

export default new PurchaseController();
