import app from './app';
import { config, validateConfig } from './config';
import { exec } from 'child_process';

// Valider la configuration au démarrage
try {
  validateConfig();
  console.log('✓ Configuration validée');
} catch (error: any) {
  console.error('✗ Erreur de configuration:', error.message);
  process.exit(1);
}

// Démarrer le serveur
const PORT = config.port;

app.listen(PORT, () => {
  const swaggerUrl = `http://localhost:${PORT}/api-docs`;
  
  console.log('\n🚀 Serveur démarré avec succès!');
  console.log(`📡 Port: ${PORT}`);
  console.log(`📚 Documentation Swagger: ${swaggerUrl}`);
  console.log(`🔗 API Base URL: http://localhost:${PORT}/api`);
  console.log(`💰 Bitnob API: ${config.bitnobApiUrl}`);
  console.log(`⛓️  Solana RPC: ${config.solanaRpcUrl}`);
  console.log(`🎁 Pourcentage de récompense: ${config.rewardPercentage}%`);
  console.log('\n🌐 Ouverture de Swagger dans votre navigateur...\n');
  
  // Ouvrir automatiquement le navigateur sur Windows
  exec(`start ${swaggerUrl}`, (error) => {
    if (error) {
      console.log('⚠️  Impossible d\'ouvrir le navigateur automatiquement');
      console.log(`   Ouvrez manuellement: ${swaggerUrl}\n`);
    }
  });
});

// Gestion des erreurs non capturées
process.on('unhandledRejection', (reason: any) => {
  console.error('Unhandled Rejection:', reason);
  process.exit(1);
});

process.on('uncaughtException', (error: Error) => {
  console.error('Uncaught Exception:', error);
  process.exit(1);
});
