import {
  Connection,
  Keypair,
  PublicKey,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction,
  LAMPORTS_PER_SOL,
} from '@solana/web3.js';
import { getAssociatedTokenAddress, getAccount } from '@solana/spl-token';
import bs58 from 'bs58';
import { config } from '../config';
import { SolanaTransferResponse } from '../types';

class SolanaService {
  private connection: Connection;
  private payer: Keypair;

  constructor() {
    this.connection = new Connection(config.solanaRpcUrl, 'confirmed');

    try {
      let privateKeyString = config.solanaPrivateKey.trim();
      
      // Enlever les guillemets si présents
      if (privateKeyString.startsWith('"') && privateKeyString.endsWith('"')) {
        privateKeyString = privateKeyString.slice(1, -1);
      }
      if (privateKeyString.startsWith("'") && privateKeyString.endsWith("'")) {
        privateKeyString = privateKeyString.slice(1, -1);
      }

      console.log('🔑 Format de clé détecté:', privateKeyString.substring(0, 50) + '...');
      
      let secretKey: Uint8Array;

      if (privateKeyString.startsWith('[')) {
        // JSON array
        secretKey = Uint8Array.from(JSON.parse(privateKeyString));
        console.log('📏 Taille de la clé (JSON array):', secretKey.length);
      } else if (/^[A-HJ-NP-Za-km-z1-9]+$/.test(privateKeyString)) {
        // Base58 (Phantom)
        secretKey = bs58.decode(privateKeyString);
        console.log('📏 Taille de la clé (Base58):', secretKey.length);
      } else {
        // Base64
        secretKey = Uint8Array.from(Buffer.from(privateKeyString, 'base64'));
        console.log('📏 Taille de la clé (Base64):', secretKey.length);
      }

      if (secretKey.length !== 64) {
        throw new Error(`Taille de clé invalide: ${secretKey.length} octets (64 requis)`);
      }

      this.payer = Keypair.fromSecretKey(secretKey);
      console.log('✅ Solana payer loaded:', this.payer.publicKey.toBase58());
    } catch (error: any) {
      console.error('❌ Erreur lors du chargement de la clé privée Solana:', error.message);
      throw new Error(`Clé privée Solana invalide: ${error.message}`);
    }
  }

  async transferSOL(
    recipientAddress: string,
    amountSOL: number
  ): Promise<SolanaTransferResponse> {
    try {
      const recipientPublicKey = new PublicKey(recipientAddress);
      const lamports = Math.floor(amountSOL * LAMPORTS_PER_SOL);

      const transaction = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: this.payer.publicKey,
          toPubkey: recipientPublicKey,
          lamports,
        })
      );

      const signature = await sendAndConfirmTransaction(
        this.connection,
        transaction,
        [this.payer]
      );

      console.log(`Transaction réussie: ${signature}`);

      return {
        success: true,
        signature,
        amount: amountSOL,
        recipient: recipientAddress,
      };
    } catch (error: any) {
      console.error('Erreur lors du transfert SOL:', error);
      throw new Error(`Échec du transfert SOL: ${error.message}`);
    }
  }

  async getBalance(address: string): Promise<number> {
    try {
      const publicKey = new PublicKey(address);
      const balance = await this.connection.getBalance(publicKey);
      return balance / LAMPORTS_PER_SOL;
    } catch (error: any) {
      console.error('Erreur lors de la récupération du solde:', error);
      throw new Error(`Échec de la récupération du solde: ${error.message}`);
    }
  }

  /**
   * Obtenir le solde USDC d'une adresse Solana
   * @param address - Adresse du wallet Solana
   * @returns Solde USDC
   */
  async getUSDCBalance(address: string): Promise<number> {
    try {
      const walletPublicKey = new PublicKey(address);
      
      // Adresse du token USDC sur Solana Devnet
      const USDC_MINT_DEVNET = new PublicKey('Gh9ZwEmdLJ8DscKNTkTqPbNwLNNBjuSzaG9Vp2KGtKJr');
      
      // Obtenir l'adresse du compte de token associé (ATA)
      const tokenAccount = await getAssociatedTokenAddress(
        USDC_MINT_DEVNET,
        walletPublicKey
      );

      // Récupérer les informations du compte
      const accountInfo = await getAccount(this.connection, tokenAccount);
      
      // USDC a 6 décimales
      const balance = Number(accountInfo.amount) / 1_000_000;
      
      console.log(`💵 Solde USDC de ${address}: ${balance}`);
      return balance;
    } catch (error: any) {
      // Si le compte n'existe pas, le solde est 0
      const errorName = error.name || '';
      const errorMessage = error.message || '';
      
      if (
        errorName === 'TokenAccountNotFoundError' ||
        errorMessage.includes('could not find account') ||
        errorMessage.includes('Invalid param: could not find account')
      ) {
        console.log(`💵 Compte USDC non trouvé pour ${address}, solde: 0`);
        return 0;
      }
      
      console.error('Erreur lors de la récupération du solde USDC:', error);
      throw new Error(`Échec de la récupération du solde USDC: ${error.message}`);
    }
  }

  /**
   * Obtenir les soldes SOL et USDC d'une adresse
   * @param address - Adresse du wallet Solana
   * @returns Objet avec les soldes SOL et USDC
   */
  async getWalletBalances(address: string): Promise<{ sol: number; usdc: number }> {
    try {
      const [solBalance, usdcBalance] = await Promise.all([
        this.getBalance(address),
        this.getUSDCBalance(address),
      ]);

      return {
        sol: solBalance,
        usdc: usdcBalance,
      };
    } catch (error: any) {
      console.error('Erreur lors de la récupération des soldes:', error);
      throw new Error(`Échec de la récupération des soldes: ${error.message}`);
    }
  }

  isValidAddress(address: string): boolean {
    try {
      new PublicKey(address);
      return true;
    } catch {
      return false;
    }
  }

  getPayerAddress(): string {
    return this.payer.publicKey.toBase58();
  }
}

export default new SolanaService();
