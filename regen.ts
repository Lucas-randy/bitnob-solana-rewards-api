import bs58 from 'bs58';
import { Keypair } from '@solana/web3.js';

const base58PrivateKey = '3P9Td3cZQ7GLuXiEuGUi9qVXvVpFuvSxWH2RYvcNkXRnG8HzTuYusTzawZ7EkraJm2RS9VhT6Sm5cGpDdgEGJxbY';

const secretKey = bs58.decode(base58PrivateKey);
const keypair = Keypair.fromSecretKey(secretKey);

console.log('✅ Nouvelle clé privée (64 octets) :');
console.log(JSON.stringify(Array.from(keypair.secretKey)));
console.log('Adresse publique :', keypair.publicKey.toBase58());
