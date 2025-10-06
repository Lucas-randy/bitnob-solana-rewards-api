import * as readline from 'readline';
import purchaseService from './services/purchase.service';
import solanaService from './services/solana.service';
import { PurchaseRequest } from './types';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(query, resolve);
  });
}

async function main() {
  console.log('\n🎯 ===== ACHAT BTC AVEC RÉCOMPENSE SOLANA =====\n');

  try {
    // Demander l'adresse Solana
    const buyerWalletAddress = await question('📍 Adresse Solana de l\'acheteur: ');

    if (!buyerWalletAddress.trim()) {
      console.error('❌ L\'adresse Solana est requise');
      rl.close();
      return;
    }

    // Valider l'adresse
    if (!solanaService.isValidAddress(buyerWalletAddress.trim())) {
      console.error('❌ Adresse Solana invalide');
      rl.close();
      return;
    }

    // Demander le montant BTC
    const amountInput = await question('💰 Montant BTC à acheter (ex: 0.0001): ');
    const amountBTC = parseFloat(amountInput);

    if (isNaN(amountBTC) || amountBTC <= 0) {
      console.error('❌ Montant invalide');
      rl.close();
      return;
    }

    // Demander la devise (optionnel)
    const currency = await question('💵 Devise (USD, EUR, NGN...) [USD]: ');

    console.log('\n⏳ Traitement de l\'achat en cours...\n');

    // Créer la requête
    const purchaseRequest: PurchaseRequest = {
      buyerWalletAddress: buyerWalletAddress.trim(),
      amountBTC,
      currency: currency.trim() || 'USD',
    };

    // Traiter l'achat
    const result = await purchaseService.processPurchase(purchaseRequest);

    // Afficher les résultats
    console.log('\n✅ ===== ACHAT RÉUSSI =====\n');
    console.log('📋 Transaction ID:', result.transactionId);
    console.log('\n💳 Détails de l\'achat:');
    console.log('  - BTC acheté:', result.purchaseDetails.amountBTC);
    console.log('  - Montant payé:', result.purchaseDetails.amountPaid, result.purchaseDetails.currency);
    console.log('  - Date:', result.purchaseDetails.timestamp);
    console.log('\n🎁 Récompense:');
    console.log('  - Montant:', result.reward.amount);
    console.log('  - Pourcentage:', result.reward.percentage + '%');
    console.log('  - Wallet:', result.reward.walletAddress);
    console.log('  - Signature TX:', result.reward.transactionSignature);
    console.log('\n' + result.message);
    console.log('\n=======================================\n');

  } catch (error: any) {
    console.error('\n❌ Erreur:', error.message);
  } finally {
    rl.close();
  }
}

main();
