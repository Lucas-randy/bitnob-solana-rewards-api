# 💵 Endpoint USDC - Lecture du Wallet

## ✅ Nouveaux Endpoints Créés

Votre responsable a demandé un endpoint pour lire le wallet USDC. **3 nouveaux endpoints** ont été créés :

### 1. **Solde USDC uniquement**
```
GET /api/wallets/usdc/{address}
```

### 2. **Tous les soldes (SOL + USDC)**
```
GET /api/wallets/all-balances/{address}
```

### 3. **Solde SOL** (déjà existant)
```
GET /api/wallets/solana/{address}
```

---

## 📖 Qu'est-ce que l'USDC ?

**USDC (USD Coin)** est un **stablecoin** :
- 1 USDC = 1 USD (toujours)
- Token SPL sur la blockchain Solana
- Utilisé pour les transactions stables (pas de volatilité comme le BTC)

---

## 🔍 Endpoint 1 : Solde USDC

### Requête

```
GET /api/wallets/usdc/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Réponse

```json
{
  "success": true,
  "data": {
    "address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "balance": 100.50,      // Solde USDC
    "currency": "USDC",
    "decimals": 6           // USDC a 6 décimales
  }
}
```

### Cas d'usage

**Scénario** : Alice veut voir combien d'USDC elle a dans son wallet Solana.

```bash
GET /api/wallets/usdc/AliceWallet123...

# Résultat : Alice a 100.50 USDC
```

---

## 🔍 Endpoint 2 : Tous les Soldes (SOL + USDC)

### Requête

```
GET /api/wallets/all-balances/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Réponse

```json
{
  "success": true,
  "data": {
    "address": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "balances": {
      "sol": 2.5,         // Solde SOL
      "usdc": 100.50      // Solde USDC
    }
  }
}
```

### Cas d'usage

**Scénario** : Afficher tous les actifs d'Alice dans un dashboard.

```javascript
// Appel API
const response = await fetch('/api/wallets/all-balances/AliceWallet...');
const data = await response.json();

// Affichage
console.log(`SOL: ${data.balances.sol}`);    // 2.5 SOL
console.log(`USDC: ${data.balances.usdc}`);  // 100.50 USDC
```

---

## 🏗️ Architecture Technique

### Adresse du Token USDC

Sur **Solana Devnet** :
```
Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr
```

Sur **Solana Mainnet** :
```
EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v
```

### Comment ça fonctionne ?

```
┌─────────────────────────────────────────────────────────────┐
│  1. Adresse Solana de l'utilisateur                         │
│     7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU           │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  2. Calcul de l'Associated Token Account (ATA)              │
│     = Adresse où sont stockés les tokens USDC               │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  3. Lecture du compte de token sur Solana                   │
│     → Récupère le montant en "raw amount"                   │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│  4. Conversion en USDC lisible                              │
│     raw_amount ÷ 1,000,000 = USDC                          │
│     (car USDC a 6 décimales)                                │
└─────────────────────────────────────────────────────────────┘
```

### Exemple de calcul

```
Raw amount: 100,500,000
Décimales: 6
USDC: 100,500,000 ÷ 1,000,000 = 100.50 USDC
```

---

## 🧪 Tests dans Swagger

### 1. Ouvrez Swagger
```
http://localhost:3000/api-docs
```

### 2. Section "Wallets"

Vous verrez 3 nouveaux endpoints :
- `GET /api/wallets/usdc/{address}` ← **NOUVEAU**
- `GET /api/wallets/all-balances/{address}` ← **NOUVEAU**
- `GET /api/wallets/solana/{address}` (existant)

### 3. Testez avec une adresse

**Adresse de test** :
```
7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

**Cliquez** : "Try it out" → "Execute"

---

## 📊 Comparaison des Endpoints

| Endpoint | Ce qu'il retourne | Utilisation |
|----------|-------------------|-------------|
| `/wallets/solana/{address}` | Solde SOL uniquement | Vérifier les SOL |
| `/wallets/usdc/{address}` | Solde USDC uniquement | Vérifier les USDC |
| `/wallets/all-balances/{address}` | SOL + USDC | Dashboard complet |

---

## 🔐 Gestion des Erreurs

### Cas 1 : Adresse invalide

**Requête** :
```
GET /api/wallets/usdc/adresse_invalide
```

**Réponse** :
```json
{
  "success": false,
  "error": {
    "code": "INVALID_ADDRESS",
    "message": "Adresse Solana invalide"
  }
}
```

### Cas 2 : Compte USDC n'existe pas

Si l'utilisateur n'a jamais reçu d'USDC, le compte de token n'existe pas.

**Réponse** :
```json
{
  "success": true,
  "data": {
    "address": "7xKXtg2C...",
    "balance": 0,  // ← Solde = 0
    "currency": "USDC",
    "decimals": 6
  }
}
```

**Note** : Pas d'erreur, juste un solde de 0.

---

## 💡 Cas d'Usage Réels

### 1. Dashboard Utilisateur

Afficher tous les actifs d'un utilisateur :

```javascript
// Récupérer tous les soldes
const response = await fetch('/api/wallets/all-balances/UserAddress...');
const { balances } = await response.json();

// Afficher dans le dashboard
<div>
  <p>SOL: {balances.sol}</p>
  <p>USDC: {balances.usdc}</p>
  <p>Total (USD): {balances.sol * solPrice + balances.usdc}</p>
</div>
```

### 2. Vérification avant paiement

Vérifier si l'utilisateur a assez d'USDC pour payer :

```javascript
const response = await fetch('/api/wallets/usdc/UserAddress...');
const { balance } = await response.json();

if (balance >= 100) {
  // L'utilisateur peut payer
  processPayment();
} else {
  // Solde insuffisant
  showError('Solde USDC insuffisant');
}
```

### 3. Historique de portefeuille

Suivre l'évolution du portefeuille :

```javascript
// Tous les jours à minuit
const balances = await getWalletBalances(userAddress);
saveToDatabase({
  date: new Date(),
  sol: balances.sol,
  usdc: balances.usdc,
});
```

---

## 🌐 Différence Devnet vs Mainnet

### Devnet (Test)
- **USDC Mint** : `Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr`
- **RPC** : `https://api.devnet.solana.com`
- **USDC gratuit** : Peut être obtenu via des faucets

### Mainnet (Production)
- **USDC Mint** : `EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v`
- **RPC** : `https://api.mainnet-beta.solana.com`
- **USDC réel** : A une vraie valeur (1 USDC = 1 USD)

**Pour passer en production**, changez l'adresse du mint dans `solana.service.ts` ligne 120.

---

## 📝 Logs du Serveur

### Exemple de logs :

```
💵 Solde USDC de 7xKXtg2C...: 100.50
💵 Compte USDC non trouvé pour 9zYxF3k..., solde: 0
💵 Solde USDC de AliceWallet...: 250.75
```

---

## ✅ Résumé pour Votre Responsable

### Ce qui a été créé :

1. ✅ **Endpoint USDC** : `GET /api/wallets/usdc/{address}`
2. ✅ **Endpoint tous les soldes** : `GET /api/wallets/all-balances/{address}`
3. ✅ **Intégration SPL Token** : Support des tokens Solana
4. ✅ **Gestion des erreurs** : Solde = 0 si le compte n'existe pas
5. ✅ **Documentation Swagger** : Endpoints testables

### Fonctionnalités :

- 💵 Lecture du solde USDC d'un wallet Solana
- 📊 Lecture de tous les soldes (SOL + USDC)
- 🔐 Validation des adresses
- 🛡️ Gestion des cas d'erreur
- 📖 Documentation complète

### Testable immédiatement :

```bash
# Redémarrer le serveur
npm run dev

# Tester dans Swagger
http://localhost:3000/api-docs

# Ou via curl
curl http://localhost:3000/api/wallets/usdc/7xKXtg2C...
```

**L'endpoint USDC est prêt et fonctionnel !** 🚀
