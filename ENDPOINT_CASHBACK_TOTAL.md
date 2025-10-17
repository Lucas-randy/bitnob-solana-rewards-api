# 💰 Endpoint Cashback Total

## ✅ Nouveaux Endpoints Créés

Deux nouveaux endpoints pour suivre les **cashbacks (récompenses)** :

### 1. **Cashback Total par Utilisateur**
```
GET /api/rewards/cashback/{walletAddress}
```

### 2. **Statistiques Globales de Cashback**
```
GET /api/rewards/stats/global
```

---

## 📊 Endpoint 1 : Cashback Total d'un Utilisateur

### Description

Obtenir le **montant total de cashback** reçu par un utilisateur spécifique.

### Requête

```bash
GET /api/rewards/cashback/7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

### Réponse

```json
{
  "success": true,
  "data": {
    "walletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "totalCashbackUSD": 15.75,        // Total en USD
    "totalCashbackSOL": 0.1575,       // Total en SOL
    "totalPurchases": 5,              // Nombre d'achats
    "completedRewards": 5,            // Récompenses distribuées
    "pendingRewards": 0,              // Récompenses en attente
    "failedRewards": 0                // Récompenses échouées
  }
}
```

### Explication des Champs

| Champ | Description | Exemple |
|-------|-------------|---------|
| `totalCashbackUSD` | Montant total de cashback en USD | 15.75 USD |
| `totalCashbackSOL` | Montant total de cashback en SOL | 0.1575 SOL |
| `totalPurchases` | Nombre total d'achats effectués | 5 |
| `completedRewards` | Nombre de récompenses distribuées avec succès | 5 |
| `pendingRewards` | Nombre de récompenses en attente | 0 |
| `failedRewards` | Nombre de récompenses échouées | 0 |

---

## 🌍 Endpoint 2 : Statistiques Globales

### Description

Obtenir les **statistiques globales** de tous les cashbacks distribués sur la plateforme.

### Requête

```bash
GET /api/rewards/stats/global
```

### Réponse

```json
{
  "success": true,
  "data": {
    "totalCashbackDistributed": 125.50,  // Total distribué (USD)
    "totalUsers": 15,                    // Nombre d'utilisateurs
    "totalRewards": 45,                  // Nombre total de récompenses
    "completedRewards": 42               // Récompenses complétées
  }
}
```

### Explication des Champs

| Champ | Description | Exemple |
|-------|-------------|---------|
| `totalCashbackDistributed` | Montant total distribué à tous les utilisateurs (USD) | 125.50 USD |
| `totalUsers` | Nombre d'utilisateurs uniques ayant reçu des récompenses | 15 |
| `totalRewards` | Nombre total de récompenses créées | 45 |
| `completedRewards` | Nombre de récompenses distribuées avec succès | 42 |

---

## 🎯 Cas d'Usage

### 1. Dashboard Utilisateur

Afficher le cashback total d'un utilisateur dans son profil :

```javascript
// Récupérer le cashback total
const response = await fetch('/api/rewards/cashback/UserWallet...');
const { data } = await response.json();

// Afficher dans le dashboard
<div className="cashback-card">
  <h2>Votre Cashback Total</h2>
  <p className="amount">${data.totalCashbackUSD}</p>
  <p className="sol-amount">{data.totalCashbackSOL} SOL</p>
  <p className="purchases">Sur {data.totalPurchases} achats</p>
</div>
```

### 2. Dashboard Admin

Afficher les statistiques globales de la plateforme :

```javascript
// Récupérer les stats globales
const response = await fetch('/api/rewards/stats/global');
const { data } = await response.json();

// Afficher dans le dashboard admin
<div className="admin-stats">
  <div className="stat-card">
    <h3>Cashback Distribué</h3>
    <p>${data.totalCashbackDistributed}</p>
  </div>
  <div className="stat-card">
    <h3>Utilisateurs</h3>
    <p>{data.totalUsers}</p>
  </div>
  <div className="stat-card">
    <h3>Récompenses</h3>
    <p>{data.completedRewards} / {data.totalRewards}</p>
  </div>
</div>
```

### 3. Programme de Fidélité

Afficher le niveau de fidélité basé sur le cashback total :

```javascript
const response = await fetch('/api/rewards/cashback/UserWallet...');
const { data } = await response.json();

let level = 'Bronze';
if (data.totalCashbackUSD >= 100) level = 'Gold';
else if (data.totalCashbackUSD >= 50) level = 'Silver';

console.log(`Niveau de fidélité: ${level}`);
```

---

## 📈 Exemple Concret

### Scénario : Alice fait plusieurs achats

#### Achat 1 : 10 USD
```json
POST /api/purchases
{ "amount": 10, "buyerWalletAddress": "Alice..." }

// Cashback : 5% de 10 = 0.50 USD
```

#### Achat 2 : 20 USD
```json
POST /api/purchases
{ "amount": 20, "buyerWalletAddress": "Alice..." }

// Cashback : 5% de 20 = 1.00 USD
```

#### Achat 3 : 50 USD
```json
POST /api/purchases
{ "amount": 50, "buyerWalletAddress": "Alice..." }

// Cashback : 5% de 50 = 2.50 USD
```

#### Vérification du Cashback Total

```bash
GET /api/rewards/cashback/Alice...
```

**Résultat** :
```json
{
  "totalCashbackUSD": 4.00,      // 0.50 + 1.00 + 2.50
  "totalCashbackSOL": 0.04,      // Équivalent en SOL
  "totalPurchases": 3,
  "completedRewards": 3
}
```

---

## 🔍 Différence entre les Endpoints

| Endpoint | Ce qu'il retourne | Utilisation |
|----------|-------------------|-------------|
| `/rewards/buyer/{address}` | Liste détaillée de toutes les récompenses | Historique complet |
| `/rewards/cashback/{address}` | **Total agrégé** du cashback | Dashboard utilisateur |
| `/rewards/stats/global` | Statistiques de toute la plateforme | Dashboard admin |

---

## 💡 Calcul du Cashback

### Comment le total est calculé ?

```typescript
// Exemple : Alice a 3 récompenses
Reward 1: 0.50 USD (completed)
Reward 2: 1.00 USD (completed)
Reward 3: 2.50 USD (pending)

// Calcul du total (seulement les "completed")
totalCashbackUSD = 0.50 + 1.00 = 1.50 USD

// Conversion en SOL (divisé par 100)
totalCashbackSOL = 1.50 / 100 = 0.015 SOL
```

**Important** : Seules les récompenses avec le statut `completed` sont comptées.

---

## 🧪 Test dans Swagger

### 1. Ouvrez Swagger
```
http://localhost:3000/api-docs
```

### 2. Section "Rewards"

Vous verrez les nouveaux endpoints :
- `GET /api/rewards/cashback/{walletAddress}` ← **NOUVEAU**
- `GET /api/rewards/stats/global` ← **NOUVEAU**

### 3. Testez avec une adresse

**Adresse de test** :
```
7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU
```

**Cliquez** : "Try it out" → "Execute"

---

## 📊 Exemple de Réponse Complète

### Utilisateur avec plusieurs achats

```json
{
  "success": true,
  "data": {
    "walletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "totalCashbackUSD": 25.50,
    "totalCashbackSOL": 0.255,
    "totalPurchases": 8,
    "completedRewards": 7,
    "pendingRewards": 1,
    "failedRewards": 0
  }
}
```

**Interprétation** :
- ✅ L'utilisateur a reçu **25.50 USD** de cashback
- ✅ Équivalent à **0.255 SOL**
- ✅ Sur **8 achats** effectués
- ✅ **7 récompenses** distribuées avec succès
- ⏳ **1 récompense** en attente
- ❌ **0 récompense** échouée

---

## 🎁 Statistiques Globales Exemple

```json
{
  "success": true,
  "data": {
    "totalCashbackDistributed": 1250.75,
    "totalUsers": 42,
    "totalRewards": 156,
    "completedRewards": 150
  }
}
```

**Interprétation** :
- 💰 **1,250.75 USD** distribués au total
- 👥 **42 utilisateurs** ont reçu des récompenses
- 🎁 **156 récompenses** créées
- ✅ **150 récompenses** distribuées (96% de succès)

---

## 🔐 Cas d'Erreur

### Utilisateur sans récompenses

```bash
GET /api/rewards/cashback/NewUser123...
```

**Résultat** :
```json
{
  "success": true,
  "data": {
    "walletAddress": "NewUser123...",
    "totalCashbackUSD": 0,
    "totalCashbackSOL": 0,
    "totalPurchases": 0,
    "completedRewards": 0,
    "pendingRewards": 0,
    "failedRewards": 0
  }
}
```

**C'est normal** : L'utilisateur n'a jamais fait d'achat.

---

## ✅ Résumé pour Votre Responsable

### Ce qui a été créé :

1. ✅ **Endpoint Cashback Utilisateur** : `GET /api/rewards/cashback/{walletAddress}`
   - Montant total de cashback (USD et SOL)
   - Nombre d'achats et récompenses
   - Statut des récompenses (complétées, en attente, échouées)

2. ✅ **Endpoint Statistiques Globales** : `GET /api/rewards/stats/global`
   - Total distribué sur la plateforme
   - Nombre d'utilisateurs
   - Taux de succès des récompenses

### Avantages :

- 📊 **Dashboard utilisateur** : Afficher le cashback total
- 📈 **Dashboard admin** : Suivre les performances de la plateforme
- 🎁 **Programme de fidélité** : Récompenser les gros acheteurs
- 📱 **Notifications** : Informer les utilisateurs de leur cashback

### Testable immédiatement :

```bash
# Redémarrer le serveur
npm run dev

# Tester dans Swagger
http://localhost:3000/api-docs

# Ou via curl
curl http://localhost:3000/api/rewards/cashback/7xKXtg2C...
curl http://localhost:3000/api/rewards/stats/global
```

**Les endpoints de cashback total sont prêts !** 🚀
