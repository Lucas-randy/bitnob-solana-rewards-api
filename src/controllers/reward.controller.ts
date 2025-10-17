import { Request, Response } from 'express';
import rewardService from '../services/reward.service';

class RewardController {
  /**
   * Obtenir une récompense par ID
   */
  async getReward(req: Request, res: Response): Promise<void> {
    try {
      const { rewardId } = req.params;
      const reward = rewardService.getReward(rewardId);

      if (!reward) {
        res.status(404).json({
          success: false,
          error: {
            code: 'REWARD_NOT_FOUND',
            message: 'Récompense non trouvée',
          },
        });
        return;
      }

      res.status(200).json({
        success: true,
        data: reward,
      });
    } catch (error: any) {
      console.error('Erreur dans getReward:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur serveur',
        },
      });
    }
  }

  /**
   * Obtenir toutes les récompenses d'un acheteur
   */
  async getRewardsByBuyer(req: Request, res: Response): Promise<void> {
    try {
      const { walletAddress } = req.params;
      const rewards = rewardService.getRewardsByBuyer(walletAddress);

      res.status(200).json({
        success: true,
        data: rewards,
        count: rewards.length,
      });
    } catch (error: any) {
      console.error('Erreur dans getRewardsByBuyer:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur serveur',
        },
      });
    }
  }

  /**
   * Obtenir toutes les récompenses
   */
  async getAllRewards(req: Request, res: Response): Promise<void> {
    try {
      const rewards = rewardService.getAllRewards();

      res.status(200).json({
        success: true,
        data: rewards,
        count: rewards.length,
      });
    } catch (error: any) {
      console.error('Erreur dans getAllRewards:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur serveur',
        },
      });
    }
  }

  /**
   * Obtenir le montant total de cashback pour un acheteur
   */
  async getTotalCashback(req: Request, res: Response): Promise<void> {
    try {
      const { walletAddress } = req.params;
      const cashbackStats = rewardService.getTotalCashback(walletAddress);

      res.status(200).json({
        success: true,
        data: {
          walletAddress,
          ...cashbackStats,
        },
      });
    } catch (error: any) {
      console.error('Erreur dans getTotalCashback:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur serveur',
        },
      });
    }
  }

  /**
   * Obtenir les statistiques globales de cashback
   */
  async getGlobalCashbackStats(req: Request, res: Response): Promise<void> {
    try {
      const stats = rewardService.getGlobalCashbackStats();

      res.status(200).json({
        success: true,
        data: stats,
      });
    } catch (error: any) {
      console.error('Erreur dans getGlobalCashbackStats:', error);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur serveur',
        },
      });
    }
  }
}

export default new RewardController();
