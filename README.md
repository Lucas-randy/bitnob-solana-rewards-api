# Bitnob Solana Rewards API

API Express TypeScript pour effectuer des achats BTC via Bitnob (sandbox testnet) et distribuer automatiquement des récompenses en tokens Solana aux acheteurs.

## 🎯 Fonctionnalités

- ✅ Achat de BTC via l'API Bitnob Sandbox
- ✅ Distribution automatique de récompenses (5% par défaut)
- ✅ Gestion des portefeuilles Solana (Devnet)
- ✅ Suivi des récompenses en temps réel
- ✅ Documentation Swagger interactive
- ✅ Validation des données avec express-validator
- ✅ Architecture modulaire (Controllers, Services, Routes)

## 🏗️ Architecture

```
src/
├── config/           # Configuration de l'application
│   ├── index.ts      # Configuration principale
│   └── swagger.ts    # Configuration Swagger
├── controllers/      # Contrôleurs (logique de requête/réponse)
│   ├── purchase.controller.ts
│   ├── reward.controller.ts
│   └── wallet.controller.ts
├── services/         # Services (logique métier)
│   ├── bitnob.service.ts
│   ├── solana.service.ts
│   ├── reward.service.ts
│   └── purchase.service.ts
├── routes/           # Définition des routes
│   ├── purchase.routes.ts
│   ├── reward.routes.ts
│   ├── wallet.routes.ts
│   └── index.ts
├── middleware/       # Middlewares Express
│   └── errorHandler.ts
├── types/            # Types TypeScript
│   └── index.ts
├── app.ts            # Configuration Express
└── server.ts         # Point d'entrée de l'application
```

## 🚀 Installation

### Prérequis

- Node.js (v16 ou supérieur)
- npm ou yarn
- Compte Bitnob Sandbox avec clé API
- Portefeuille Solana (Devnet)

### Étapes d'installation

1. **Cloner le projet**
```bash
cd "c:/xampp/htdocs/reward example"
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env
```

Éditez le fichier `.env` avec vos propres valeurs :

```env
PORT=3000
BITNOB_API_KEY=votre_clé_api_bitnob
BITNOB_API_URL=https://sandboxapi.bitnob.co
SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_PRIVATE_KEY=votre_clé_privée_solana
REWARD_PERCENTAGE=5
```

### 📝 Obtenir les clés API

#### Bitnob Sandbox
1. Créez un compte sur [Bitnob](https://bitnob.com)
2. Accédez au dashboard développeur
3. Générez une clé API pour le mode Sandbox
4. Copiez la clé dans `.env`

#### Solana Wallet
```bash
# Installer Solana CLI
npm install -g @solana/web3.js

# Générer un nouveau portefeuille (ou utiliser un existant)
# La clé privée doit être au format array JSON ou base64
```

## 🎮 Utilisation

### Mode 1 : Interface Interactive (Recommandé pour les tests)
Lancez le script interactif qui vous demandera les informations :
```bash
npm run dev
```

Vous serez invité à entrer :
- 📍 **Adresse Solana de l'acheteur** (ex: `6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt`)
- 💰 **Montant BTC** (ex: `0.0001`)
- 💵 **Devise** (ex: `USD`, optionnel)

Le script effectuera l'achat et affichera les résultats directement.

### Mode 2 : Serveur API avec Swagger
Démarrez le serveur API complet :
```bash
npm run server
```

Le serveur démarre sur `http://localhost:3000`
- Documentation Swagger : `http://localhost:3000/api-docs`
- Testez les endpoints via l'interface Swagger

### Compiler et démarrer en production
```bash
npm run build
npm start
```

## 📚 Documentation API

### Swagger UI
Accédez à la documentation interactive : `http://localhost:3000/api-docs`

### Endpoints principaux

#### 1. Créer un achat avec récompense
```http
POST /api/purchases
Content-Type: application/json

{
  "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  "amountBTC": 0.001,
  "currency": "USD"
}
```

**Réponse :**
```json
{
  "success": true,
  "transactionId": "txn_123456789",
  "purchaseDetails": {
    "amountBTC": 0.001,
    "amountPaid": 45.50,
    "currency": "USD",
    "timestamp": "2025-10-05T15:30:00Z"
  },
  "reward": {
    "amount": 2.275,
    "percentage": 5,
    "walletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "transactionSignature": "5j7s6NiJS3JAkvgkoc18WVAsiSaci2pxB2A6ueCJP4tprA2u..."
  },
  "message": "Achat réussi et récompense distribuée"
}
```

#### 2. Obtenir les récompenses d'un acheteur
```http
GET /api/rewards/buyer/{walletAddress}
```

#### 3. Vérifier le solde Solana
```http
GET /api/wallets/solana/{address}
```

#### 4. Obtenir le taux BTC
```http
GET /api/wallets/btc-rate?currency=USD
```

#### 5. Health Check
```http
GET /api/health
```

## 🔧 Configuration

### Pourcentage de récompense
Modifiez `REWARD_PERCENTAGE` dans `.env` (par défaut : 5%)

### Réseau Solana
- **Devnet** (par défaut) : `https://api.devnet.solana.com`
- **Mainnet** : `https://api.mainnet-beta.solana.com`

### Mode Bitnob
- **Sandbox** (par défaut) : `https://sandboxapi.bitnob.co`
- **Production** : `https://api.bitnob.co`

## 🧪 Tests

### Tester avec curl
```bash
# Créer un achat
curl -X POST http://localhost:3000/api/purchases \
  -H "Content-Type: application/json" \
  -d '{
    "buyerWalletAddress": "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
    "amountBTC": 0.001,
    "currency": "USD"
  }'
```

### Tester avec Postman
Importez la collection depuis `/api-docs.json`

## 🛡️ Sécurité

- ✅ Helmet.js pour les en-têtes HTTP sécurisés
- ✅ CORS configuré
- ✅ Validation des entrées avec express-validator
- ✅ Gestion des erreurs centralisée
- ✅ Variables d'environnement pour les secrets

## 📦 Technologies utilisées

- **Express** - Framework web
- **TypeScript** - Typage statique
- **Axios** - Client HTTP
- **@solana/web3.js** - SDK Solana
- **Swagger** - Documentation API
- **express-validator** - Validation des données

## 🐛 Dépannage

### Erreur : "Configuration manquante"
Vérifiez que toutes les variables requises sont définies dans `.env`

### Erreur : "Clé privée Solana invalide"
Assurez-vous que la clé est au format array JSON `[1,2,3,...]` ou base64

### Erreur : "Échec de l'achat BTC"
Vérifiez votre clé API Bitnob et que vous êtes en mode Sandbox

## 📄 Licence

ISC

## 👨‍💻 Support

Pour toute question ou problème, ouvrez une issue sur le dépôt GitHub.
