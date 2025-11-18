#!/bin/bash
# Script d'installation pour macOS/Linux
# Usage: chmod +x install.sh && ./install.sh

echo "🚀 Installation des dépendances KeyCertify..."

# Mettre à jour pip
echo ""
echo "📦 Mise à jour de pip..."
python -m pip install --upgrade pip setuptools wheel

# Installer les dépendances
echo ""
echo "📦 Installation des packages Python..."
pip install -r requirements.txt

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation réussie!"
    echo ""
    echo "Prochaines étapes:"
    echo "1. Créer le fichier .env: cp .env.example .env"
    echo "2. Éditer .env et configurer les paramètres"
    echo "3. Lancer le serveur: python run.py"
else
    echo ""
    echo "❌ Erreur lors de l'installation"
    echo "Essayez d'installer manuellement les packages un par un"
fi

