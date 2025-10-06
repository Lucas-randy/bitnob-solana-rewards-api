# 🎭 Mode Simulation

## Pourquoi le mode simulation ?

L'API Bitnob nécessite une configuration complète et un compte vérifié pour fonctionner en mode réel. Pour faciliter les tests et le développement, un **mode simulation** est activé par défaut.

## ✅ Ce qui fonctionne en mode simulation

### 1. Achat BTC (`POST /api/purchases`)
- Simule un achat BTC
- Calcule le montant de BTC basé sur un taux fictif (45,000 USD/BTC)
- Génère un ID de transaction unique
- **Distribue réellement les récompenses en SOL** sur Solana Devnet

### 2. Taux de change (`GET /api/wallets/btc-rate`)
- Retourne des taux fictifs mais réalistes :
  - USD: 45,000
  - EUR: 42,000
  - NGN: 35,000,000
  - GBP: 36,000

### 3. Solde Bitnob (`GET /api/wallets/bitnob`)
- Retourne un solde fictif de 1,000 USD

## 🔄 Exemple de flux complet

### Requête
```json
POST /api/purchases
{
  "buyerWalletAddress": "6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt",
  "amount": 10,
  "currency": "USD"
}
```

### Traitement
1. **Simulation achat BTC** : 10 USD → 0.000222 BTC (fictif)
2. **Calcul récompense** : 5% de 10 USD = 0.50 USD
3. **Distribution réelle** : 0.005 SOL envoyés à l'adresse Solana (RÉEL sur Devnet)

### Réponse
```json
{
  "success": true,
  "transactionId": "mock_txn_abc123...",
  "purchaseDetails": {
    "amountBTC": 0.000222,
    "amountPaid": 10.10,
    "currency": "USD",
    "timestamp": "2025-10-06T12:00:00Z"
  },
  "reward": {
    "amount": 0.50,
    "percentage": 5,
    "walletAddress": "6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt",
    "transactionSignature": "5j7s6NiJS3JAkvgkoc18WVAsiSaci2pxB2A6ueCJP4tprA2u..." // RÉEL
  },
  "message": "Achat réussi et récompense distribuée"
}
```

## ⚠️ Important

- **L'achat BTC est simulé** (aucune transaction réelle avec Bitnob)
- **Les récompenses SOL sont RÉELLES** (transactions sur Solana Devnet)
- Assurez-vous d'avoir des SOL dans votre wallet configuré pour payer les frais

## 🔧 Passer en mode réel (optionnel)

Pour utiliser la vraie API Bitnob :

1. Configurez correctement votre compte Bitnob
2. Vérifiez votre clé API
3. Modifiez `src/services/bitnob.service.ts` :
   ```typescript
   private useMockMode: boolean = false; // Désactiver la simulation
   ```

## 📊 Vérifier les transactions Solana

Les récompenses sont réellement envoyées sur Solana Devnet. Vous pouvez les vérifier :

1. **Via l'API** :
   ```
   GET /api/wallets/solana/{address}
   ```

2. **Via Solana Explorer** :
   ```
   https://explorer.solana.com/address/{address}?cluster=devnet
   ```

3. **Via la signature de transaction** :
   ```
   https://explorer.solana.com/tx/{signature}?cluster=devnet
   ```

## 💡 Conseils pour les tests

1. **Montants recommandés** : 10-100 USD
2. **Vérifiez votre solde SOL** avant de tester
3. **Utilisez le faucet** si nécessaire : https://faucet.solana.com
4. **Consultez les logs** pour voir les détails des transactions

## 🎯 Résumé

| Fonctionnalité | Mode Simulation | Mode Réel |
|----------------|-----------------|-----------|
| Achat BTC | ✅ Simulé | ❌ Nécessite config |
| Taux de change | ✅ Fictif | ❌ Nécessite config |
| Solde Bitnob | ✅ Fictif | ❌ Nécessite config |
| Récompenses SOL | ✅ **RÉEL** | ✅ **RÉEL** |
| Transactions Solana | ✅ **RÉEL** | ✅ **RÉEL** |

Le mode simulation vous permet de tester l'intégralité du flux de récompenses sans avoir besoin d'une configuration Bitnob complète ! 🚀
