import axios from 'axios';

/**
 * Service pour récupérer les cours des cryptomonnaies en temps réel
 * Utilise l'API CoinGecko (gratuite, pas besoin de clé API)
 */
class CryptoPriceService {
  private baseUrl = 'https://api.coingecko.com/api/v3';
  private cache: Map<string, { rate: number; timestamp: number }> = new Map();
  private cacheDuration = 60000; // Cache de 1 minute

  /**
   * Obtenir le taux de change BTC en temps réel
   * @param currency - Devise cible (USD, EUR, GBP, NGN, etc.)
   * @returns Taux de change BTC/devise
   */
  async getBTCRate(currency: string = 'USD'): Promise<number> {
    const cacheKey = `BTC-${currency.toUpperCase()}`;
    const now = Date.now();

    // Vérifier le cache
    const cached = this.cache.get(cacheKey);
    if (cached && now - cached.timestamp < this.cacheDuration) {
      console.log(`📊 Taux BTC/${currency} (cache): ${cached.rate}`);
      return cached.rate;
    }

    try {
      // Appeler l'API CoinGecko
      const response = await axios.get(`${this.baseUrl}/simple/price`, {
        params: {
          ids: 'bitcoin',
          vs_currencies: currency.toLowerCase(),
        },
        timeout: 5000,
      });

      const rate = response.data.bitcoin[currency.toLowerCase()];

      if (!rate) {
        throw new Error(`Devise ${currency} non supportée`);
      }

      // Mettre en cache
      this.cache.set(cacheKey, { rate, timestamp: now });

      console.log(`📊 Taux BTC/${currency} (API): ${rate}`);
      return rate;
    } catch (error: any) {
      console.error('❌ Erreur lors de la récupération du taux BTC:', error.message);

      // En cas d'erreur, utiliser le cache même expiré
      if (cached) {
        console.log(`⚠️  Utilisation du cache expiré: ${cached.rate}`);
        return cached.rate;
      }

      // Fallback sur des taux approximatifs
      const fallbackRates: { [key: string]: number } = {
        USD: 65000,
        EUR: 60000,
        GBP: 52000,
        NGN: 95000000,
        CAD: 88000,
        AUD: 98000,
      };

      const fallbackRate = fallbackRates[currency.toUpperCase()] || 65000;
      console.log(`⚠️  Utilisation du taux de secours: ${fallbackRate}`);
      return fallbackRate;
    }
  }

  /**
   * Obtenir les taux pour plusieurs devises
   * @param currencies - Liste des devises (ex: ['USD', 'EUR', 'GBP'])
   * @returns Objet avec les taux pour chaque devise
   */
  async getBTCRates(currencies: string[]): Promise<{ [key: string]: number }> {
    try {
      const response = await axios.get(`${this.baseUrl}/simple/price`, {
        params: {
          ids: 'bitcoin',
          vs_currencies: currencies.map((c) => c.toLowerCase()).join(','),
        },
        timeout: 5000,
      });

      const rates: { [key: string]: number } = {};
      for (const currency of currencies) {
        const rate = response.data.bitcoin[currency.toLowerCase()];
        if (rate) {
          rates[currency.toUpperCase()] = rate;
        }
      }

      console.log('📊 Taux BTC multiples:', rates);
      return rates;
    } catch (error: any) {
      console.error('❌ Erreur lors de la récupération des taux multiples:', error.message);
      throw error;
    }
  }

  /**
   * Convertir un montant en devise vers BTC
   * @param amount - Montant en devise
   * @param currency - Devise source
   * @returns Montant en BTC
   */
  async convertToBTC(amount: number, currency: string = 'USD'): Promise<number> {
    const rate = await this.getBTCRate(currency);
    return amount / rate;
  }

  /**
   * Convertir un montant BTC vers une devise
   * @param btcAmount - Montant en BTC
   * @param currency - Devise cible
   * @returns Montant en devise
   */
  async convertFromBTC(btcAmount: number, currency: string = 'USD'): Promise<number> {
    const rate = await this.getBTCRate(currency);
    return btcAmount * rate;
  }

  /**
   * Vider le cache (utile pour les tests)
   */
  clearCache(): void {
    this.cache.clear();
    console.log('🗑️  Cache vidé');
  }
}

export default new CryptoPriceService();
