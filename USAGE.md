# 🚀 Guide d'utilisation rapide

## Mode Interactif (npm run dev)

### 1. Démarrer le script
```bash
npm run dev
```

### 2. Exemple d'utilisation

```
🎯 ===== ACHAT BTC AVEC RÉCOMPENSE SOLANA =====

📍 Adresse Solana de l'acheteur: 6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt
💰 Montant BTC à acheter (ex: 0.0001): 0.0001
💵 Devise (USD, EUR, NGN...) [USD]: USD

⏳ Traitement de l'achat en cours...

✅ ===== ACHAT RÉUSSI =====

📋 Transaction ID: txn_123456789

💳 Détails de l'achat:
  - BTC acheté: 0.0001
  - Montant payé: 4.50 USD
  - Date: 2025-10-06T12:00:00Z

🎁 Récompense:
  - Montant: 0.225
  - Pourcentage: 5%
  - Wallet: 6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt
  - Signature TX: 5j7s6NiJS3JAkvgkoc18WVAsiSaci2pxB2A6ueCJP4tprA2u...

Achat réussi et récompense distribuée

=======================================
```

## Mode Serveur API (npm run server)

### 1. Démarrer le serveur
```bash
npm run server
```

### 2. Accéder à Swagger
Ouvrez votre navigateur : `http://localhost:3000/api-docs`

### 3. Tester l'endpoint `/api/purchases`
```json
{
  "buyerWalletAddress": "6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt",
  "amountBTC": 0.0001,
  "currency": "USD"
}
```

## 💡 Conseils

### Obtenir des SOL sur Devnet
1. Allez sur https://faucet.solana.com
2. Entrez votre adresse : `6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt`
3. Sélectionnez "Devnet"
4. Cliquez sur "Request Airdrop"

### Montants recommandés pour les tests
- `0.00001` BTC ≈ $0.50 USD
- `0.0001` BTC ≈ $4-5 USD
- `0.001` BTC ≈ $40-50 USD

### Vérifier le solde Solana
Via l'API :
```
GET http://localhost:3000/api/wallets/solana/6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt
```

Via Solana Explorer :
```
https://explorer.solana.com/address/6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt?cluster=devnet
```

## 🔧 Dépannage

### Erreur : "Clé privée Solana invalide"
- Vérifiez que le fichier `.env` existe (pas `.env.example`)
- La clé doit être au format array JSON sans guillemets :
  ```
  SOLANA_PRIVATE_KEY=[119,33,185,...]
  ```

### Erreur : "Insufficient funds"
- Votre wallet configuré n'a pas assez de SOL
- Utilisez le faucet pour obtenir des SOL gratuits

### Erreur : "Bitnob API error"
- Vérifiez votre clé API Bitnob dans `.env`
- Assurez-vous d'avoir du solde sur votre compte Bitnob Sandbox
