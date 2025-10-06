import bs58 from 'bs58';
import { Keypair } from '@solana/web3.js';

// Ta clé privée Base58 exportée depuis Phantom
const base58PrivateKey = '3P9Td3cZQ7GLuXiEuGUi9qVXvVpFuvSxWH2RYvcNkXRnG8HzTuYusTzawZ7EkraJm2RS9VhT6Sm5cGpDdgEGJxbY';

// Décoder Base58 → Uint8Array (64 bytes)
const secretKey = bs58.decode(base58PrivateKey);

// Créer le keypair à partir de la clé secrète complète
const keypair = Keypair.fromSecretKey(secretKey);

console.log('✅ JSON array à coller dans .env :');
console.log(JSON.stringify(Array.from(secretKey)));
console.log('Adresse publique :', keypair.publicKey.toBase58());
