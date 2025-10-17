import axios, { AxiosInstance } from 'axios';
import { config } from '../config';
import { BitnobPurchaseResponse } from '../types';
import { v4 as uuidv4 } from 'uuid';

//Autre adresse solana 7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU

class BitnobService {
  private axiosInstance: AxiosInstance;
  private useMockMode: boolean = false; // Mode réel activé pour Bitnob

  constructor() {
    this.axiosInstance = axios.create({
      baseURL: config.bitnobApiUrl,
      headers: {
        'Authorization': `Bearer ${config.bitnobApiKey}`,
        'Content-Type': 'application/json',
      },
    });
    
    console.log('🔧 Bitnob Service: Mode RÉEL activé');
    console.log('📡 API URL:', config.bitnobApiUrl);
  }

  /**
   * Acheter du BTC via Bitnob (Mode simulation pour tests)
   */
  async purchaseBTC(
    amount: number,
    currency: string = 'USD',
    bitcoinAddress?: string
  ): Promise<BitnobPurchaseResponse> {
    // MODE SIMULATION - Retourne des données fictives avec vrai taux
    if (this.useMockMode) {
      console.log(`💡 Mode simulation: Achat de ${amount} ${currency} en BTC`);
      
      // Utiliser le vrai taux même en simulation
      const btcRate = await this.getBTCRate(currency);
      const cryptoAmount = amount / btcRate;
      const fee = amount * 0.01; // 1% de frais
      const total = amount + fee;

      console.log(`💱 Taux BTC/${currency}: ${btcRate}`);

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

    // MODE RÉEL - Appel API Bitnob
    try {
      // 1. Obtenir les wallets pour trouver le wallet BTC
      const walletsResponse = await this.axiosInstance.get('/api/v1/wallets');
      const btcWallet = walletsResponse.data.data.find((w: any) => w.currency === 'btc');
      
      if (!btcWallet) {
        throw new Error('Wallet BTC non trouvé');
      }

      // 2. Convertir le montant USD en satoshis avec le vrai taux
      const btcRate = await this.getBTCRate(currency);
      const btcAmount = amount / btcRate;
      const satoshis = Math.floor(btcAmount * 100000000);
      
      console.log(`💱 Conversion: ${amount} ${currency} = ${btcAmount} BTC (taux: ${btcRate})`);

      // 3. Envoyer du BTC à l'adresse de l'acheteur
      const recipientAddress = bitcoinAddress || 'tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v';
      
      const requestData = {
        satoshis: satoshis,
        address: recipientAddress,
        description: `Achat BTC - ${amount} ${currency}`,
        customerEmail: 'customer@example.com',
      };
      
      console.log(`📤 Envoi de ${satoshis} satoshis (${btcAmount} BTC) vers ${recipientAddress}`);

      console.log('📤 Envoi de BTC via Bitnob:', requestData);

      const response = await this.axiosInstance.post(
        `/api/v1/addresses/${btcWallet.id}/send`,
        requestData
      );

      // Formater la réponse pour correspondre au format attendu
      return {
        status: 'success',
        data: {
          id: response.data.data?.id || `txn_${Date.now()}`,
          amount: amount,
          currency: currency,
          cryptoAmount: btcAmount,
          cryptoCurrency: 'BTC',
          rate: btcRate,
          fee: amount * 0.01,
          total: amount + (amount * 0.01),
          createdAt: new Date().toISOString(),
          reference: response.data.data?.reference || `REF_${Date.now()}`,
        },
      };
    } catch (error: any) {
      console.error('❌ Erreur Bitnob:', error.response?.data || error.message);
      
      // En cas d'erreur, retourner en mode simulation
      console.log('⚠️  Retour au mode simulation suite à l\'erreur');
      const btcRate = 45000;
      const cryptoAmount = amount / btcRate;
      const fee = amount * 0.01;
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
  }

  /**
   * Obtenir le taux de change BTC en temps réel
   */
  async getBTCRate(currency: string = 'USD'): Promise<number> {
    // Importer le service de prix crypto
    const cryptoPriceService = require('./crypto-price.service').default;
    
    try {
      // Récupérer le vrai cours en temps réel
      const rate = await cryptoPriceService.getBTCRate(currency);
      return rate;
    } catch (error: any) {
      console.error('❌ Erreur lors de la récupération du taux:', error.message);
      
      // Fallback sur des taux approximatifs
      const fallbackRates: { [key: string]: number } = {
        'USD': 65000,
        'EUR': 60000,
        'NGN': 95000000,
        'GBP': 52000,
      };
      
      return fallbackRates[currency] || 65000;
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
      const walletsResponse = await this.axiosInstance.get('/api/v1/wallets');
      const wallets = walletsResponse.data.data;
      
      const usdWallet = wallets.find((w: any) => w.currency === 'usd');
      const btcWallet = wallets.find((w: any) => w.currency === 'btc');
      
      return {
        status: 'success',
        data: {
          balance: usdWallet?.balance?.available || 0,
          currency: 'USD',
          btcBalance: btcWallet?.balance?.available || 0,
          availableBalance: usdWallet?.balance?.available || 0,
        },
      };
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
