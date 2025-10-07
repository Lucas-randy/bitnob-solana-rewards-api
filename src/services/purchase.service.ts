import { PurchaseRequest, PurchaseResponse } from '../types';
import bitnobService from './bitnob.service';
import rewardService from './reward.service';
import solanaService from './solana.service';

/**
 * {
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "buyerBitcoinAddress": "tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v",
  "amount": 5,
  "currency": "USD"
}
 */

/**
 * Purchases
Opérations d'achat BTC avec récompenses



POST
/api/purchases
Créer un achat BTC avec récompense

Parameters
Cancel
Reset
No parameters

Request body

application/json
Edit Value
Schema
{
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "buyerBitcoinAddress": "tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v",
  "amount": 5,
  "currency": "USD"
}
Execute
Clear
Responses
Curl

curl -X 'POST' \
  'http://localhost:3000/api/purchases' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "buyerBitcoinAddress": "tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v",
  "amount": 5,
  "currency": "USD"
}'
Request URL
http://localhost:3000/api/purchases
Server response
Code	Details
201	
Response body
Download
{
  "success": true,
  "transactionId": "mock_txn_01119ecc-98ab-43eb-810b-f06603b480ce",
  "purchaseDetails": {
    "amountBTC": 0.00011111111111111112,
    "amountPaid": 5.05,
    "currency": "USD",
    "timestamp": "2025-10-06T17:26:46.152Z"
  },
  "reward": {
    "id": "42b083a5-edc4-4d50-b611-2e3ec0175031",
    "amount": 0.2525,
    "percentage": 5,
    "walletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "transactionSignature": "5c5mE3BXQUyEk5Qn87tWgT9CWbocwL2Kcmb3aMPAEBbJfpxx8djw5KHBEjQTLCUF4rLZ7pNmMmx4UwJ4M5igdqxh"
  },
  "message": "Achat réussi et récompense distribuée"
}
 */


class PurchaseService {
  /**
   * Traiter un achat BTC avec récompense
   */
  async processPurchase(
    purchaseRequest: PurchaseRequest
  ): Promise<PurchaseResponse> {
    const { buyerWalletAddress, buyerBitcoinAddress, amount, currency = 'USD' } = purchaseRequest;

    // Valider l'adresse Solana
    if (!solanaService.isValidAddress(buyerWalletAddress)) {
      throw new Error('Adresse de portefeuille Solana invalide');
    }

    try {
      // 1. Effectuer l'achat BTC via Bitnob et l'envoyer à l'adresse Bitcoin de l'acheteur
      const bitnobResponse = await bitnobService.purchaseBTC(
        amount,
        currency,
        buyerBitcoinAddress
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
          id: distributedReward.id,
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
