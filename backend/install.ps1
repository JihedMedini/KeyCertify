# Script d'installation pour Windows
# Usage: .\install.ps1

Write-Host "Installation des dépendances KeyCertify..." -ForegroundColor Green

# Mettre à jour pip
Write-Host "`nMise à jour de pip..." -ForegroundColor Yellow
python -m pip install --upgrade pip setuptools wheel

# Installer les dépendances
Write-Host "`nInstallation des packages Python..." -ForegroundColor Yellow
pip install -r requirements.txt

if ($LASTEXITCODE -eq 0) {
    Write-Host "`n✅ Installation réussie!" -ForegroundColor Green
    Write-Host "`nProchaines étapes:" -ForegroundColor Cyan
    Write-Host "1. Créer le fichier .env: copy .env.example .env" -ForegroundColor White
    Write-Host "2. Éditer .env et configurer TESSERACT_CMD_PATH" -ForegroundColor White
    Write-Host "3. Lancer le serveur: python run.py" -ForegroundColor White
} else {
    Write-Host "`n❌ Erreur lors de l'installation" -ForegroundColor Red
    Write-Host "Essayez d'installer manuellement les packages un par un" -ForegroundColor Yellow
}

