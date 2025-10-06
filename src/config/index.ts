import dotenv from 'dotenv';
import { AppConfig } from '../types';

dotenv.config();

export const config: AppConfig = {
  port: parseInt(process.env.PORT || '3000', 10),
  bitnobApiKey: process.env.BITNOB_API_KEY || '',
  bitnobApiUrl: process.env.BITNOB_API_URL || 'https://sandboxapi.bitnob.co',
  solanaRpcUrl: process.env.SOLANA_RPC_URL || 'https://api.devnet.solana.com',
  solanaPrivateKey: process.env.SOLANA_PRIVATE_KEY || '',
  rewardPercentage: parseFloat(process.env.REWARD_PERCENTAGE || '5'),
  rewardTokenMint: process.env.REWARD_TOKEN_MINT || undefined,
};

export const validateConfig = (): void => {
  const requiredFields: (keyof AppConfig)[] = [
    'bitnobApiKey',
    'solanaPrivateKey',
  ];

  const missingFields = requiredFields.filter(
    (field) => !config[field] || config[field] === ''
  );

  if (missingFields.length > 0) {
    throw new Error(
      `Configuration manquante: ${missingFields.join(', ')}. Vérifiez votre fichier .env`
    );
  }
};
