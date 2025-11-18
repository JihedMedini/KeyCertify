# 🚀 Démarrage Rapide - KeyCertify

## Installation en 5 minutes

### Prérequis
- Python 3.9+
- Node.js 18+
- Tesseract OCR installé

### 1. Installer Tesseract

**Windows:**
```
Télécharger depuis: r
Installer dans: C:\Program Files\Tesseract-OCR\
```

**macOS:**
```bash
brew install tesseract tesseract-lang
```

**Linux:**
```bash
sudo apt-get install tesseract-ocr tesseract-ocr-fra
```

### 2. Backend (Terminal 1)

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

pip install -r requirements.txt

# Créer .env
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Éditer .env - IMPORTANT pour Windows:
# TESSERACT_CMD_PATH=C:/Program Files/Tesseract-OCR/tesseract.exe

python run.py
```

### 3. Frontend (Terminal 2)

```bash
cd frontend
npm install
npm run dev
```

### 4. Accéder à l'application

- 🌐 **App**: http://localhost:3000
- 📚 **API Docs**: http://localhost:8000/api/docs

### 5. Compte de test

- Email: `demo@example.com`
- Password: `demo123`

---

## Test rapide

1. Connectez-vous avec le compte demo
2. Cliquez sur "Upload"
3. Glissez-déposez un PDF ou image
4. Attendez le traitement OCR
5. Visualisez les résultats d'analyse

---

## 🐛 Problème?

**Tesseract non trouvé (Windows):**
- Vérifiez `.env` : `TESSERACT_CMD_PATH=C:/Program Files/Tesseract-OCR/tesseract.exe`

**Erreur PDF:**
- Installez Poppler (voir SETUP.md)

**Port utilisé:**
- Changez le port dans `.env` (backend) ou `vite.config.js` (frontend)

---

Pour plus de détails, voir [SETUP.md](SETUP.md)

