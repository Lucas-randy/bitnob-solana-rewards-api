// Types pour les achats BTC
export interface PurchaseRequest {
  buyerWalletAddress: string; // Adresse du portefeuille Solana (pour récompense)
  buyerBitcoinAddress?: string; // Adresse Bitcoin (pour recevoir le BTC)
  amount: number; // Montant en USD (ou autre devise)
  currency?: string; // Devise pour l'achat (USD, EUR, etc.)
}

export interface PurchaseResponse {
  success: boolean;
  transactionId: string;
  purchaseDetails: {
    amountBTC: number;
    amountPaid: number;
    currency: string;
    timestamp: string;
  };
  reward: {
    id: string;
    amount: number;
    percentage: number;
    walletAddress: string;
    transactionSignature?: string;
  };
  message: string;
}

// Types pour Bitnob
export interface BitnobPurchaseRequest {
  amount: number;
  currency: string;
  cryptoCurrency: string;
}

export interface BitnobPurchaseResponse {
  status: string;
  data: {
    id: string;
    amount: number;
    currency: string;
    cryptoAmount: number;
    cryptoCurrency: string;
    rate: number;
    fee: number;
    total: number;
    createdAt: string;
    reference: string;
  };
}

// Types pour les récompenses
export interface Reward {
  id: string;
  buyerWalletAddress: string;
  purchaseAmount: number;
  rewardAmount: number;
  rewardPercentage: number;
  status: 'pending' | 'completed' | 'failed';
  transactionSignature?: string;
  createdAt: string;
  updatedAt: string;
}

// Types pour Solana
export interface SolanaTransferRequest {
  recipientAddress: string;
  amount: number;
}

export interface SolanaTransferResponse {
  success: boolean;
  signature: string;
  amount: number;
  recipient: string;
}

// Types pour les erreurs
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: any;
  };
}

// Configuration
export interface AppConfig {
  port: number;
  bitnobApiKey: string;
  bitnobApiUrl: string;
  solanaRpcUrl: string;
  solanaPrivateKey: string;
  rewardPercentage: number;
  rewardTokenMint?: string; // Optionnel: pour les tokens SPL
}
