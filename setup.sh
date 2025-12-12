#!/bin/bash

# Script d'installation pour Webflow Clone Next.js

echo "🚀 Installation du projet Webflow Clone Next.js"
echo ""

# Vérifier Node.js
echo "📦 Vérification de Node.js..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer depuis https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node -v)
echo "✅ Node.js version: $NODE_VERSION"

# Vérifier npm
echo "📦 Vérification de npm..."
if ! command -v npm &> /dev/null; then
    echo "❌ npm n'est pas installé."
    exit 1
fi

NPM_VERSION=$(npm -v)
echo "✅ npm version: $NPM_VERSION"

# Fixer les permissions npm si nécessaire
echo ""
echo "🔧 Vérification des permissions npm..."
if [ ! -w ~/.npm ]; then
    echo "⚠️  Correction des permissions npm..."
    sudo chown -R $(whoami) ~/.npm 2>/dev/null || echo "Permissions déjà correctes"
fi

# Nettoyer les anciennes installations
if [ -d "node_modules" ]; then
    echo ""
    echo "🧹 Nettoyage des anciennes installations..."
    rm -rf node_modules package-lock.json
fi

# Installer les dépendances
echo ""
echo "📥 Installation des dépendances..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation réussie!"
    echo ""
    echo "🎉 Le projet est prêt!"
    echo ""
    echo "Pour démarrer le serveur de développement:"
    echo "  npm run dev"
    echo ""
    echo "Le site sera accessible sur: http://localhost:3000"
else
    echo ""
    echo "❌ L'installation a échoué."
    echo "Essayez de corriger les permissions avec:"
    echo "  sudo chown -R \$(whoami) ~/.npm"
    echo ""
    echo "Puis relancez ce script."
    exit 1
fi
