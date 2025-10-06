import axios from 'axios';
import * as dotenv from 'dotenv';

dotenv.config();

const API_KEY = process.env.BITNOB_API_KEY;
const BASE_URL = process.env.BITNOB_API_URL || 'https://sandboxapi.bitnob.co';

console.log('\n🔍 === TEST BITNOB API ===\n');
console.log('API Key:', API_KEY?.substring(0, 20) + '...');
console.log('Base URL:', BASE_URL);
console.log('\n');

async function testBitnobEndpoints() {
  const headers = {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
  };

  // Test 1: Obtenir le profil utilisateur
  console.log('1️⃣ Test: Obtenir le profil utilisateur');
  try {
    const profile = await axios.get(`${BASE_URL}/api/v1/users/me`, { headers });
    console.log('✅ Profil:', profile.data);
  } catch (error: any) {
    console.log('❌ Erreur profil:', error.response?.status, error.response?.data);
  }

  // Test 2: Obtenir les wallets
  console.log('\n2️⃣ Test: Obtenir les wallets');
  try {
    const wallets = await axios.get(`${BASE_URL}/api/v1/wallets`, { headers });
    console.log('✅ Wallets:', wallets.data);
  } catch (error: any) {
    console.log('❌ Erreur wallets:', error.response?.status, error.response?.data);
  }

  // Test 3: Obtenir le solde
  console.log('\n3️⃣ Test: Obtenir le solde');
  try {
    const balance = await axios.get(`${BASE_URL}/api/v1/wallets/balance`, { headers });
    console.log('✅ Solde:', balance.data);
  } catch (error: any) {
    console.log('❌ Erreur solde:', error.response?.status, error.response?.data);
  }

  // Test 4: Obtenir les transactions
  console.log('\n4️⃣ Test: Obtenir les transactions');
  try {
    const transactions = await axios.get(`${BASE_URL}/api/v1/transactions`, { headers });
    console.log('✅ Transactions:', transactions.data);
  } catch (error: any) {
    console.log('❌ Erreur transactions:', error.response?.status, error.response?.data);
  }

  // Test 5: Obtenir le taux BTC
  console.log('\n5️⃣ Test: Obtenir le taux BTC/USD');
  try {
    const rate = await axios.get(`${BASE_URL}/api/v1/rates/btc`, { headers });
    console.log('✅ Taux BTC:', rate.data);
  } catch (error: any) {
    console.log('❌ Erreur taux:', error.response?.status, error.response?.data);
  }

  // Test 6: Tester l'achat BTC (endpoint possible)
  console.log('\n6️⃣ Test: Endpoints disponibles pour achat BTC');
  const buyEndpoints = [
    '/api/v1/wallets/buy-crypto',
    '/api/v1/orders/buy',
    '/api/v1/swap',
    '/api/v1/addresses/send',
  ];

  for (const endpoint of buyEndpoints) {
    try {
      // On fait juste un GET pour voir si l'endpoint existe
      await axios.get(`${BASE_URL}${endpoint}`, { headers });
      console.log(`✅ Endpoint existe: ${endpoint}`);
    } catch (error: any) {
      if (error.response?.status === 405) {
        console.log(`⚠️  Endpoint existe (POST requis): ${endpoint}`);
      } else if (error.response?.status === 404) {
        console.log(`❌ Endpoint n'existe pas: ${endpoint}`);
      } else {
        console.log(`⚠️  ${endpoint}:`, error.response?.status, error.response?.data?.message);
      }
    }
  }

  console.log('\n=== FIN DES TESTS ===\n');
}

testBitnobEndpoints();
