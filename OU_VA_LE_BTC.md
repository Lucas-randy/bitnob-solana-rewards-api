# 🪙 Où va le BTC acheté ?

## 📍 Flux complet de l'achat

### Requête de l'acheteur

```json
POST /api/purchases
{
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",  // Adresse Solana
  "buyerBitcoinAddress": "tb1qxxx...",  // Adresse Bitcoin (NOUVEAU)
  "amount": 5,
  "currency": "USD"
}
```

### Calcul

- **Montant** : 5 USD
- **Taux BTC** : 45,000 USD/BTC
- **BTC acheté** : 5 ÷ 45,000 = **0.00011111 BTC** (11,111 satoshis)
- **Récompense** : 5% de 5 USD = **0.25 USD** → **0.0025 SOL**

---

## 🔄 Processus étape par étape

```
┌─────────────────────────────────────────────────────────────┐
│  1. ACHETEUR (Alice)                                        │
│  • Envoie la requête avec :                                 │
│    - Adresse Solana: 7xKXtg2C... (pour récompense)        │
│    - Adresse Bitcoin: tb1qxxx... (pour recevoir BTC)      │
│    - Montant: 5 USD                                         │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  2. VOTRE API                                               │
│  • Reçoit la demande                                        │
│  • Appelle Bitnob pour acheter du BTC                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  3. BITNOB                                                  │
│  • Débite VOTRE wallet USD (-5 USD)                        │
│  • Achète 0.00011111 BTC                                    │
│  • Envoie le BTC vers l'adresse Bitcoin d'Alice           │
└─────────────────────────────────────────────────────────────┘
         ↓ 0.00011111 BTC                    ↓ Récompense
┌──────────────────────┐           ┌──────────────────────────┐
│  WALLET BITCOIN      │           │  VOTRE WALLET SOLANA     │
│  d'Alice             │           │  6CeRCX1V...             │
│  tb1qxxx...          │           │                          │
│  ✅ Reçoit BTC       │           │  • Envoie 0.0025 SOL    │
└──────────────────────┘           └──────────────────────────┘
                                              ↓
                                   ┌──────────────────────────┐
                                   │  WALLET SOLANA d'Alice   │
                                   │  7xKXtg2C...             │
                                   │  ✅ Reçoit récompense    │
                                   └──────────────────────────┘
```

---

## 📊 Résultat final

### Ce qu'Alice reçoit :

1. **BTC** : 0.00011111 BTC sur son adresse Bitcoin `tb1qxxx...`
2. **Récompense SOL** : 0.0025 SOL sur son adresse Solana `7xKXtg2C...`

### Ce que vous payez :

1. **USD** : 5 USD depuis votre wallet Bitnob
2. **SOL** : 0.0025 SOL depuis votre wallet Solana

---

## 🔍 Comment vérifier ?

### 1. Vérifier le BTC reçu (Blockchain Bitcoin)

**Sur Bitcoin Testnet Explorer** :
```
https://blockstream.info/testnet/address/tb1qxxx...
```

Vous verrez :
- Transaction entrante de 0.00011111 BTC
- Provenant de votre wallet Bitnob

### 2. Vérifier dans Bitnob Dashboard

**Allez sur** : https://app.bitnob.com

**Dashboard → Transactions** :
```
Action: Send Bitcoin
Amount: 0.00011111 BTC ($5.00)
Recipient: tb1qxxx... (adresse d'Alice)
Status: Completed
```

### 3. Vérifier la récompense SOL (Blockchain Solana)

**Sur Solana Explorer** :
```
https://explorer.solana.com/address/7xKXtg2C...?cluster=devnet
```

Vous verrez :
- Transaction entrante de 0.0025 SOL
- Provenant de votre wallet `6CeRCX1V...`

---

## ⚠️ Important à savoir

### Si l'acheteur ne fournit PAS d'adresse Bitcoin :

```json
{
  "buyerWalletAddress": "7xKXtg2C...",
  "amount": 5,
  // buyerBitcoinAddress: NON FOURNIE
}
```

**Résultat** :
- Le BTC est envoyé à une **adresse par défaut** : `tb1q9h0yjdupyfpxfjg24rpx755xrplvzd9hz2nj7v`
- L'acheteur reçoit quand même sa **récompense SOL**

### Recommandation :

**Toujours demander l'adresse Bitcoin** pour que l'acheteur reçoive son BTC !

---

## 💡 Exemple concret

### Alice veut acheter du BTC

**Requête** :
```json
{
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "buyerBitcoinAddress": "tb1qalice123...",
  "amount": 5,
  "currency": "USD"
}
```

**Résultat** :
1. ✅ Alice reçoit **0.00011111 BTC** sur `tb1qalice123...`
2. ✅ Alice reçoit **0.0025 SOL** sur `7xKXtg2C...`
3. ✅ Transaction visible dans Bitnob Dashboard
4. ✅ Transaction visible sur Bitcoin Explorer
5. ✅ Transaction visible sur Solana Explorer

---

## 🎯 Résumé

| Élément | Destination | Vérifiable sur |
|---------|-------------|----------------|
| **BTC acheté** | Adresse Bitcoin de l'acheteur | Bitcoin Explorer + Bitnob Dashboard |
| **Récompense SOL** | Adresse Solana de l'acheteur | Solana Explorer |
| **Coût USD** | Débité de votre wallet Bitnob | Bitnob Dashboard |
| **Coût SOL** | Débité de votre wallet Solana | Solana Explorer |

Le BTC ne reste **JAMAIS** dans votre wallet. Il est **automatiquement envoyé** à l'adresse Bitcoin fournie par l'acheteur ! 🚀
