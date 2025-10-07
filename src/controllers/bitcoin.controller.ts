import { Request, Response } from 'express';
import axios from 'axios';

class BitcoinController {
  /**
   * Obtenir le solde d'une adresse Bitcoin (Testnet)
   */
  async getBitcoinBalance(req: Request, res: Response): Promise<void> {
    try {
      const { address } = req.params;

      // Valider le format de l'adresse Bitcoin
      if (!address || !address.startsWith('tb1')) {
        res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_ADDRESS',
            message: 'Adresse Bitcoin testnet invalide (doit commencer par tb1)',
          },
        });
        return;
      }

      // Appeler l'API Blockstream pour obtenir le solde
      const response = await axios.get(
        `https://blockstream.info/testnet/api/address/${address}`
      );

      const data = response.data;

      // Calculer le solde en BTC
      const balanceSatoshis = data.chain_stats.funded_txo_sum - data.chain_stats.spent_txo_sum;
      const balanceBTC = balanceSatoshis / 100000000;

      res.status(200).json({
        success: true,
        data: {
          address: address,
          balance: balanceBTC,
          balanceSatoshis: balanceSatoshis,
          currency: 'BTC',
          network: 'testnet',
          transactions: {
            total: data.chain_stats.tx_count,
            received: data.chain_stats.funded_txo_count,
            sent: data.chain_stats.spent_txo_count,
          },
          explorer: `https://blockstream.info/testnet/address/${address}`,
        },
      });
    } catch (error: any) {
      console.error('Erreur lors de la récupération du solde Bitcoin:', error.message);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur lors de la récupération du solde Bitcoin',
        },
      });
    }
  }

  /**
   * Obtenir les transactions d'une adresse Bitcoin
   */
  async getBitcoinTransactions(req: Request, res: Response): Promise<void> {
    try {
      const { address } = req.params;

      if (!address || !address.startsWith('tb1')) {
        res.status(400).json({
          success: false,
          error: {
            code: 'INVALID_ADDRESS',
            message: 'Adresse Bitcoin testnet invalide',
          },
        });
        return;
      }

      // Obtenir les transactions
      const response = await axios.get(
        `https://blockstream.info/testnet/api/address/${address}/txs`
      );

      const transactions = response.data.map((tx: any) => ({
        txid: tx.txid,
        confirmed: tx.status.confirmed,
        blockHeight: tx.status.block_height,
        blockTime: tx.status.block_time ? new Date(tx.status.block_time * 1000).toISOString() : null,
        fee: tx.fee,
        explorer: `https://blockstream.info/testnet/tx/${tx.txid}`,
      }));

      res.status(200).json({
        success: true,
        data: {
          address: address,
          transactions: transactions,
          count: transactions.length,
        },
      });
    } catch (error: any) {
      console.error('Erreur lors de la récupération des transactions:', error.message);
      res.status(500).json({
        success: false,
        error: {
          code: 'SERVER_ERROR',
          message: error.message || 'Erreur lors de la récupération des transactions',
        },
      });
    }
  }
}

export default new BitcoinController();
