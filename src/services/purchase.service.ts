import { PurchaseRequest, PurchaseResponse } from '../types';
import bitnobService from './bitnob.service';
import rewardService from './reward.service';
import solanaService from './solana.service';

class PurchaseService {
  /**
   * Traiter un achat BTC avec récompense
   */
  async processPurchase(
    purchaseRequest: PurchaseRequest
  ): Promise<PurchaseResponse> {
    const { buyerWalletAddress, amount, currency = 'USD' } = purchaseRequest;

    // Valider l'adresse Solana
    if (!solanaService.isValidAddress(buyerWalletAddress)) {
      throw new Error('Adresse de portefeuille Solana invalide');
    }

    try {
      // 1. Effectuer l'achat BTC via Bitnob avec le montant en USD
      const bitnobResponse = await bitnobService.purchaseBTC(
        amount,
        currency
      );

      // 2. Créer la récompense basée sur le montant payé
      const reward = await rewardService.createReward(
        buyerWalletAddress,
        bitnobResponse.data.total
      );

      // 4. Distribuer la récompense
      const distributedReward = await rewardService.distributeReward(reward.id);

      // 5. Construire la réponse
      const response: PurchaseResponse = {
        success: true,
        transactionId: bitnobResponse.data.id,
        purchaseDetails: {
          amountBTC: bitnobResponse.data.cryptoAmount,
          amountPaid: bitnobResponse.data.total,
          currency: bitnobResponse.data.currency,
          timestamp: bitnobResponse.data.createdAt,
        },
        reward: {
          amount: distributedReward.rewardAmount,
          percentage: distributedReward.rewardPercentage,
          walletAddress: distributedReward.buyerWalletAddress,
          transactionSignature: distributedReward.transactionSignature,
        },
        message: 'Achat réussi et récompense distribuée',
      };

      return response;
    } catch (error: any) {
      console.error('Erreur lors du traitement de l\'achat:', error);
      throw new Error(`Échec du traitement de l'achat: ${error.message}`);
    }
  }
}

export default new PurchaseService();
