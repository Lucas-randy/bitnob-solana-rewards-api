import { Router } from 'express';
import purchaseRoutes from './purchase.routes';
import rewardRoutes from './reward.routes';
import walletRoutes from './wallet.routes';
import bitcoinRoutes from './bitcoin.routes';
import purchaseController from '../controllers/purchase.controller';

const router = Router();

// Health check
router.get('/health', purchaseController.healthCheck);

// Routes principales
router.use('/purchases', purchaseRoutes);
router.use('/rewards', rewardRoutes);
router.use('/wallets', walletRoutes);
router.use('/bitcoin', bitcoinRoutes);

export default router;
