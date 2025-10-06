import { v4 as uuidv4 } from 'uuid';
import { Reward } from '../types';
import { config } from '../config';
import solanaService from './solana.service';

class RewardService {
  // Stockage en mémoire des récompenses (en production, utiliser une base de données)
  private rewards: Map<string, Reward> = new Map();

  /**
   * Calculer le montant de la récompense
   */
  calculateRewardAmount(purchaseAmount: number): number {
    return (purchaseAmount * config.rewardPercentage) / 100;
  }

  /**
   * Créer une récompense
   */
  async createReward(
    buyerWalletAddress: string,
    purchaseAmount: number
  ): Promise<Reward> {
    const rewardAmount = this.calculateRewardAmount(purchaseAmount);
    
    const reward: Reward = {
      id: uuidv4(),
      buyerWalletAddress,
      purchaseAmount,
      rewardAmount,
      rewardPercentage: config.rewardPercentage,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    this.rewards.set(reward.id, reward);
    return reward;
  }

  /**
   * Distribuer la récompense en SOL
   */
  async distributeReward(rewardId: string): Promise<Reward> {
    const reward = this.rewards.get(rewardId);

    if (!reward) {
      throw new Error(`Récompense non trouvée: ${rewardId}`);
    }

    if (reward.status === 'completed') {
      throw new Error('Récompense déjà distribuée');
    }

    try {
      // Convertir le montant de la récompense en SOL (ici on suppose 1:1, ajuster selon vos besoins)
      const rewardInSOL = reward.rewardAmount / 100; // Exemple: diviser par 100 pour avoir un montant raisonnable

      // Envoyer les SOL
      const transferResult = await solanaService.transferSOL(
        reward.buyerWalletAddress,
        rewardInSOL
      );

      // Mettre à jour la récompense
      reward.status = 'completed';
      reward.transactionSignature = transferResult.signature;
      reward.updatedAt = new Date().toISOString();

      this.rewards.set(rewardId, reward);

      return reward;
    } catch (error: any) {
      // Marquer comme échouée
      reward.status = 'failed';
      reward.updatedAt = new Date().toISOString();
      this.rewards.set(rewardId, reward);

      throw new Error(`Échec de la distribution de la récompense: ${error.message}`);
    }
  }

  /**
   * Obtenir une récompense par ID
   */
  getReward(rewardId: string): Reward | undefined {
    return this.rewards.get(rewardId);
  }

  /**
   * Obtenir toutes les récompenses d'un acheteur
   */
  getRewardsByBuyer(buyerWalletAddress: string): Reward[] {
    return Array.from(this.rewards.values()).filter(
      (reward) => reward.buyerWalletAddress === buyerWalletAddress
    );
  }

  /**
   * Obtenir toutes les récompenses
   */
  getAllRewards(): Reward[] {
    return Array.from(this.rewards.values());
  }
}

export default new RewardService();
