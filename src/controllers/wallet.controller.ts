import { Request, Response } from 'express';
import solanaService from '../services/solana.service';
import bitnobService from '../services/bitnob.service';

class WalletController {
  /**
   * Obtenir le solde d'un portefeuille Solana
   */
  async getSolanaBalance(req: Request, res: Response): Promise<void> {
    try {
      const { address } = req.params;

      if (!solanaService.isValidAddress(address)) {
        res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_ADDRESS',
            message: 'Adresse Solana invalide',
          },
        });
        return;
      }

      const balance = await solanaService.getBalance(address);

      res.status(200).json({
        success: true,
        data: {
          address,
          balance,
          currency: 'SOL',
        },
      });
    } catch (error: any) {
      console.error('Erreur dans getSolanaBalance:', error);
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
   * Obtenir le solde du portefeuille Bitnob
   */
  async getBitnobBalance(req: Request, res: Response): Promise<void> {
    try {
      const balance = await bitnobService.getWalletBalance();

      res.status(200).json({
        success: true,
        data: balance,
      });
    } catch (error: any) {
      console.error('Erreur dans getBitnobBalance:', error);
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
   * Obtenir le taux de change BTC
   */
  async getBTCRate(req: Request, res: Response): Promise<void> {
    try {
      const { currency = 'USD' } = req.query;
      const rate = await bitnobService.getBTCRate(currency as string);

      res.status(200).json({
        success: true,
        data: {
          currency,
          crypto: 'BTC',
          rate,
          timestamp: new Date().toISOString(),
        },
      });
    } catch (error: any) {
      console.error('Erreur dans getBTCRate:', error);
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
   * Obtenir le solde USDC d'un portefeuille Solana
   */
  async getUSDCBalance(req: Request, res: Response): Promise<void> {
    try {
      const { address } = req.params;

      if (!solanaService.isValidAddress(address)) {
        res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_ADDRESS',
            message: 'Adresse Solana invalide',
          },
        });
        return;
      }

      const balance = await solanaService.getUSDCBalance(address);

      res.status(200).json({
        success: true,
        data: {
          address,
          balance,
          currency: 'USDC',
          decimals: 6,
        },
      });
    } catch (error: any) {
      console.error('Erreur dans getUSDCBalance:', error);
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
   * Obtenir tous les soldes d'un portefeuille Solana (SOL + USDC)
   */
  async getAllBalances(req: Request, res: Response): Promise<void> {
    try {
      const { address } = req.params;

      if (!solanaService.isValidAddress(address)) {
        res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_ADDRESS',
            message: 'Adresse Solana invalide',
          },
        });
        return;
      }

      const balances = await solanaService.getWalletBalances(address);

      res.status(200).json({
        success: true,
        data: {
          address,
          balances: {
            sol: balances.sol,
            usdc: balances.usdc,
          },
        },
      });
    } catch (error: any) {
      console.error('Erreur dans getAllBalances:', error);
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

export default new WalletController();
