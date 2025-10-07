import swaggerJsdoc from 'swagger-jsdoc';
import { config } from './index';

const options: swaggerJsdoc.Options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Bitnob Solana Rewards API',
      version: '1.0.0',
      description: `
        API pour effectuer des achats BTC via Bitnob (sandbox testnet) 
        et distribuer automatiquement des récompenses en tokens Solana aux acheteurs.
        
        ## Fonctionnalités
        - Achat de BTC via Bitnob Sandbox
        - Distribution automatique de récompenses (5% par défaut)
        - Gestion des portefeuilles Solana
        - Suivi des récompenses
        
        ## Configuration requise
        - Clé API Bitnob (sandbox)
        - Portefeuille Solana (devnet)
        - Variables d'environnement configurées
      `,
      contact: {
        name: 'Support API',
        email: 'support@example.com',
      },
      license: {
        name: 'ISC',
      },
    },
    servers: [
      {
        url: `http://localhost:${config.port}`,
        description: 'Serveur de développement',
      },
      {
        url: 'https://api.example.com',
        description: 'Serveur de production',
      },
    ],
    tags: [
      {
        name: 'Purchases',
        description: 'Opérations d\'achat BTC avec récompenses',
      },
      {
        name: 'Rewards',
        description: 'Gestion et consultation des récompenses',
      },
      {
        name: 'Wallets',
        description: 'Informations sur les portefeuilles et taux de change',
      },
      {
        name: 'Bitcoin',
        description: 'Consultation des soldes et transactions Bitcoin',
      },
    ],
    components: {
      schemas: {
        PurchaseRequest: {
          type: 'object',
          required: ['buyerWalletAddress', 'amount'],
          properties: {
            buyerWalletAddress: {
              type: 'string',
              description: 'Adresse du portefeuille Solana de l\'acheteur',
              example: '6CeRCX1VKfzHMb25wL26WYsGooXq8MhvbdRaA2sYLidt',
            },
            amount: {
              type: 'number',
              description: 'Montant en USD (ou autre devise) à dépenser pour acheter du BTC',
              example: 10,
              minimum: 1,
            },
            currency: {
              type: 'string',
              description: 'Devise pour l\'achat',
              example: 'USD',
              default: 'USD',
            },
          },
        },
        PurchaseResponse: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: true,
            },
            transactionId: {
              type: 'string',
              example: 'txn_123456789',
            },
            purchaseDetails: {
              type: 'object',
              properties: {
                amountBTC: {
                  type: 'number',
                  example: 0.001,
                },
                amountPaid: {
                  type: 'number',
                  example: 45.50,
                },
                currency: {
                  type: 'string',
                  example: 'USD',
                },
                timestamp: {
                  type: 'string',
                  format: 'date-time',
                },
              },
            },
            reward: {
              type: 'object',
              properties: {
                amount: {
                  type: 'number',
                  example: 2.275,
                },
                percentage: {
                  type: 'number',
                  example: 5,
                },
                walletAddress: {
                  type: 'string',
                  example: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
                },
                transactionSignature: {
                  type: 'string',
                  example: '5j7s6NiJS3JAkvgkoc18WVAsiSaci2pxB2A6ueCJP4tprA2u...',
                },
              },
            },
            message: {
              type: 'string',
              example: 'Achat réussi et récompense distribuée',
            },
          },
        },
        Reward: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              format: 'uuid',
              example: '123e4567-e89b-12d3-a456-426614174000',
            },
            buyerWalletAddress: {
              type: 'string',
              example: '7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU',
            },
            purchaseAmount: {
              type: 'number',
              example: 45.50,
            },
            rewardAmount: {
              type: 'number',
              example: 2.275,
            },
            rewardPercentage: {
              type: 'number',
              example: 5,
            },
            status: {
              type: 'string',
              enum: ['pending', 'completed', 'failed'],
              example: 'completed',
            },
            transactionSignature: {
              type: 'string',
              example: '5j7s6NiJS3JAkvgkoc18WVAsiSaci2pxB2A6ueCJP4tprA2u...',
            },
            createdAt: {
              type: 'string',
              format: 'date-time',
            },
            updatedAt: {
              type: 'string',
              format: 'date-time',
            },
          },
        },
        Error: {
          type: 'object',
          properties: {
            success: {
              type: 'boolean',
              example: false,
            },
            error: {
              type: 'object',
              properties: {
                code: {
                  type: 'string',
                  example: 'VALIDATION_ERROR',
                },
                message: {
                  type: 'string',
                  example: 'Données invalides',
                },
                details: {
                  type: 'object',
                },
              },
            },
          },
        },
      },
    },
  },
  apis: ['./src/routes/*.ts'],
};

export const swaggerSpec = swaggerJsdoc(options);
