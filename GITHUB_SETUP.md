# 🚀 Pousser le projet sur GitHub

## Étapes à suivre

### 1. Créer le dépôt sur GitHub
1. Allez sur https://github.com/new
2. Nom du dépôt : `bitnob-solana-rewards-api`
3. Description : `API Express TypeScript pour achats BTC via Bitnob avec récompenses Solana`
4. Choisissez Public ou Private
5. **NE COCHEZ RIEN** (pas de README, .gitignore, ou license)
6. Cliquez sur "Create repository"

### 2. Lier et pousser le code

Remplacez `VOTRE_USERNAME` par votre nom d'utilisateur GitHub :

```bash
cd "c:/xampp/htdocs/reward example"
git remote add origin https://github.com/VOTRE_USERNAME/bitnob-solana-rewards-api.git
git branch -M main
git push -u origin main
```

### 3. Vérifier

Allez sur `https://github.com/VOTRE_USERNAME/bitnob-solana-rewards-api` pour voir votre projet !

## 📝 Commandes Git utiles

### Mettre à jour le dépôt après des modifications
```bash
git add .
git commit -m "Description des changements"
git push
```

### Voir le statut
```bash
git status
```

### Voir l'historique
```bash
git log --oneline
```

## ⚠️ Important

Le fichier `.env` est dans `.gitignore` et ne sera **PAS** poussé sur GitHub (c'est normal pour la sécurité).

Seul `.env.example` sera visible sur GitHub.

## 🔐 Sécurité

Avant de pousser, vérifiez que ces fichiers sensibles sont bien dans `.gitignore` :
- ✅ `.env`
- ✅ `node_modules/`
- ✅ `dist/`

Ces fichiers ne seront jamais poussés sur GitHub.
