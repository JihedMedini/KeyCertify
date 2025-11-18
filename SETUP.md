# Guide de Configuration Rapide

## Installation Complète - Étapes Détaillées

### Étape 1: Installer Tesseract OCR

#### Windows
1. Télécharger Tesseract depuis : https://github.com/UB-Mannheim/tesseract/wiki
2. Installer dans `C:\Program Files\Tesseract-OCR\`
3. Ajouter au PATH ou noter le chemin complet vers `tesseract.exe`

#### macOS
```bash
brew install tesseract
brew install tesseract-lang  # Pour les langues (français, etc.)
```

#### Linux (Ubuntu/Debian)
```bash
sudo apt-get update
sudo apt-get install tesseract-ocr
sudo apt-get install tesseract-ocr-fra  # Pour le français
sudo apt-get install tesseract-ocr-eng  # Pour l'anglais
```

### Étape 2: Installer Poppler (pour PDF)

Le package `pdf2image` nécessite Poppler pour convertir les PDF en images.

#### Windows
1. Télécharger Poppler : https://github.com/oschwartz10612/poppler-windows/releases/
2. Extraire dans `C:\poppler` (ou autre dossier)
3. Ajouter `C:\poppler\Library\bin` au PATH

#### macOS
```bash
brew install poppler
```

#### Linux
```bash
sudo apt-get install poppler-utils
```

### Étape 3: Configuration Backend

```bash
cd backend

# Créer environnement virtuel
python -m venv venv

# Activer (Windows)
venv\Scripts\activate

# Activer (macOS/Linux)
source venv/bin/activate

# Installer dépendances
pip install -r requirements.txt

# Créer fichier .env
# Windows
copy .env.example .env
# macOS/Linux
cp .env.example .env

# Éditer .env avec vos configurations :
# - TESSERACT_CMD_PATH (Windows uniquement)
#   Exemple: C:/Program Files/Tesseract-OCR/tesseract.exe
# - SECRET_KEY (générer une clé aléatoire)
#   Python: python -c "import secrets; print(secrets.token_urlsafe(32))"
```

**Important pour Windows** : Configurer le chemin Tesseract dans `.env` :
```
TESSERACT_CMD_PATH=C:/Program Files/Tesseract-OCR/tesseract.exe
```

### Étape 4: Configuration Frontend

```bash
cd frontend

# Installer dépendances
npm install

# (Optionnel) Créer .env.local
echo VITE_API_URL=http://localhost:8000 > .env.local
```

### Étape 5: Lancer l'Application

#### Terminal 1 - Backend
```bash
cd backend
venv\Scripts\activate  # Windows
# source venv/bin/activate  # macOS/Linux
python run.py
# ou
uvicorn app.main:app --reload --port 8000
```

#### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

### Étape 6: Accéder à l'Application

- **Frontend** : http://localhost:3000
- **API Backend** : http://localhost:8000
- **Documentation API** : http://localhost:8000/api/docs

### Compte Démo

- **Email** : `demo@example.com`
- **Mot de passe** : `demo123`

## Dépannage

### Erreur Tesseract non trouvé

**Windows** : Vérifier le chemin dans `.env`
```env
TESSERACT_CMD_PATH=C:/Program Files/Tesseract-OCR/tesseract.exe
```

**macOS/Linux** : Vérifier l'installation
```bash
tesseract --version
```

### Erreur avec pdf2image

Vérifier que Poppler est installé et dans le PATH :
```bash
pdftoppm -h  # Devrait afficher l'aide
```

### Erreur CORS

Vérifier que les URLs dans `backend/app/main.py` correspondent à votre frontend :
```python
allow_origins=["http://localhost:3000", "http://localhost:5173"]
```

### Port déjà utilisé

Changer le port dans :
- Backend : `backend/.env` (PORT=8001)
- Frontend : `frontend/vite.config.js` (port: 3001)

## Tests Rapides

### Tester Tesseract
```bash
tesseract --version
tesseract test.png output.txt -l fra+eng
```

### Tester l'API
```bash
curl http://localhost:8000/api/health
```

### Tester l'OCR Backend
```python
python -c "import pytesseract; from PIL import Image; print('OK')"
```

## Prochaines Étapes

1. Configurer une base de données PostgreSQL (optionnel pour le MVP)
2. Générer une vraie SECRET_KEY pour la production
3. Configurer les variables d'environnement pour l'IA (OpenAI)
4. Ajouter des tests
5. Déployer sur cloud (AWS/Azure)

