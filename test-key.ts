import { Keypair } from '@solana/web3.js';
import bs58 from 'bs58';
import * as dotenv from 'dotenv';

// Charger le .env
dotenv.config();

console.log('\n=== TEST DE CLÉ SOLANA ===\n');

// Vérifier ce qui est chargé depuis .env
const envKey = process.env.SOLANA_PRIVATE_KEY;
console.log('1️⃣ Clé depuis .env (premiers 100 chars):', envKey?.substring(0, 100));
console.log('   Longueur totale:', envKey?.length);

if (!envKey) {
  console.error('❌ SOLANA_PRIVATE_KEY non trouvée dans .env');
  process.exit(1);
}

// Tester le parsing
try {
  let cleanKey = envKey.trim();
  
  // Enlever les guillemets
  if (cleanKey.startsWith('"') && cleanKey.endsWith('"')) {
    cleanKey = cleanKey.slice(1, -1);
    console.log('2️⃣ Guillemets doubles enlevés');
  }
  if (cleanKey.startsWith("'") && cleanKey.endsWith("'")) {
    cleanKey = cleanKey.slice(1, -1);
    console.log('2️⃣ Guillemets simples enlevés');
  }

  console.log('3️⃣ Clé nettoyée (premiers 100 chars):', cleanKey.substring(0, 100));

  let secretKey: Uint8Array;

  if (cleanKey.startsWith('[')) {
    console.log('4️⃣ Format détecté: JSON Array');
    const parsed = JSON.parse(cleanKey);
    console.log('   Nombre d\'éléments:', parsed.length);
    secretKey = Uint8Array.from(parsed);
  } else if (/^[A-HJ-NP-Za-km-z1-9]+$/.test(cleanKey)) {
    console.log('4️⃣ Format détecté: Base58');
    secretKey = bs58.decode(cleanKey);
  } else {
    console.log('4️⃣ Format détecté: Base64');
    secretKey = Uint8Array.from(Buffer.from(cleanKey, 'base64'));
  }

  console.log('5️⃣ Taille de la clé:', secretKey.length, 'octets');

  if (secretKey.length !== 64) {
    console.error(`❌ ERREUR: La clé doit faire 64 octets, pas ${secretKey.length}`);
    process.exit(1);
  }

  const keypair = Keypair.fromSecretKey(secretKey);
  console.log('✅ Clé valide!');
  console.log('📍 Adresse publique:', keypair.publicKey.toBase58());
  console.log('\n=== TEST RÉUSSI ===\n');

} catch (error: any) {
  console.error('❌ ERREUR:', error.message);
  console.error(error);
  process.exit(1);
}
