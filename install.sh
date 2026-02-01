#!/bin/bash

echo "🚀 Démarrage de l'application UICI_ISN..."
echo ""

# Vérifier si Node.js est installé
if ! command -v node &> /dev/null; then
    echo "❌ Node.js n'est pas installé. Veuillez l'installer d'abord."
    exit 1
fi

echo "📦 Installation des dépendances du backend..."
cd backend
npm install
echo ""

echo "📦 Installation des dépendances du frontend..."
cd ../frontend
npm install
echo ""

echo "✅ Installation terminée!"
echo ""
echo "Pour démarrer l'application :"
echo ""
echo "Terminal 1 - Backend:"
echo "  cd backend && npm start"
echo ""
echo "Terminal 2 - Frontend:"
echo "  cd frontend && npm run dev"
echo ""
echo "Puis ouvrez http://localhost:5173 dans votre navigateur"
