import axios, { AxiosInstance } from 'axios';
import { config } from '../config';
import { BitnobPurchaseResponse } from '../types';
import { v4 as uuidv4 } from 'uuid';

class BitnobService {
  private axiosInstance: AxiosInstance;
  private useMockMode: boolean = true; // Mode simulation pour les tests

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: config.bitnobApiUrl,
      headers: {
        'Authorization': `Bearer ${config.bitnobApiKey}`,
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Acheter du BTC via Bitnob (Mode simulation pour tests)
   */
  async purchaseBTC(
    amount: number,
    currency: string = 'USD'
  ): Promise<BitnobPurchaseResponse> {
    // MODE SIMULATION - Retourne des données fictives
    if (this.useMockMode) {
      console.log(`💡 Mode simulation: Achat de ${amount} ${currency} en BTC`);
      
      const btcRate = 45000; // Taux BTC approximatif
      const cryptoAmount = amount / btcRate;
      const fee = amount * 0.01; // 1% de frais
      const total = amount + fee;

      return {
        status: 'success',
        data: {
          id: `mock_txn_${uuidv4()}`,
          amount: amount,
          currency: currency,
          cryptoAmount: cryptoAmount,
          cryptoCurrency: 'BTC',
          rate: btcRate,
          fee: fee,
          total: total,
          createdAt: new Date().toISOString(),
          reference: `REF_${Date.now()}`,
        },
      };
    }

    // MODE RÉEL - Appel API Bitnob (nécessite configuration complète)
    try {
      const requestData = {
        amount,
        currency,
        cryptoCurrency: 'BTC',
      };

      const response = await this.axiosInstance.post<BitnobPurchaseResponse>(
        '/api/v1/wallets/buy-crypto',
        requestData
      );

      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de l\'achat BTC via Bitnob:', error.response?.data || error.message);
      throw new Error(
        `Échec de l'achat BTC: ${error.response?.data?.message || error.message}`
      );
    }
  }

  /**
   * Obtenir le taux de change BTC
   */
  async getBTCRate(currency: string = 'USD'): Promise<number> {
    // MODE SIMULATION
    if (this.useMockMode) {
      const rates: { [key: string]: number } = {
        'USD': 45000,
        'EUR': 42000,
        'NGN': 35000000,
        'GBP': 36000,
      };
      return rates[currency] || 45000;
    }

    // MODE RÉEL
    try {
      const response = await this.axiosInstance.get(
        `/api/v1/rates/${currency}/BTC`
      );
      return response.data.data.rate;
    } catch (error: any) {
      console.error('Erreur lors de la récupération du taux BTC:', error.response?.data || error.message);
      throw new Error(
        `Échec de la récupération du taux: ${error.response?.data?.message || error.message}`
      );
    }
  }

  /**
   * Vérifier le solde du portefeuille
   */
  async getWalletBalance(): Promise<any> {
    // MODE SIMULATION
    if (this.useMockMode) {
      return {
        status: 'success',
        data: {
          balance: 1000,
          currency: 'USD',
          btcBalance: 0.02222,
          availableBalance: 1000,
        },
      };
    }

    // MODE RÉEL
    try {
      const response = await this.axiosInstance.get('/api/v1/wallets/balance');
      return response.data;
    } catch (error: any) {
      console.error('Erreur lors de la récupération du solde:', error.response?.data || error.message);
      throw new Error(
        `Échec de la récupération du solde: ${error.response?.data?.message || error.message}`
      );
    }
  }

  /**
   * Activer/Désactiver le mode simulation
   */
  setMockMode(enabled: boolean): void {
    this.useMockMode = enabled;
    console.log(`🔧 Mode simulation Bitnob: ${enabled ? 'ACTIVÉ' : 'DÉSACTIVÉ'}`);
  }
}

export default new BitnobService();
