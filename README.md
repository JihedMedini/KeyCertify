# KeyCertify - Legal Document Intelligence Platform

Une plateforme SaaS innovante pour l'analyse intelligente de documents légaux utilisant OCR et IA, conçue pour démontrer des compétences techniques dans le domaine LegalTech.

## 🎯 Fonctionnalités Principales

### 1. **OCR Avancé**
- Extraction de texte à partir de documents scannés (PDF, images)
- Reconnaissance multi-langues (Français/Anglais)
- Préprocessing d'images pour améliorer la précision
- Calcul de score de confiance OCR

### 2. **Analyse Intelligente**
- **Classification automatique** : Identification du type de document (contrat, certificat, facture, etc.)
- **Extraction de métadonnées** : Dates, montants, références, entités
- **Vérification de conformité** : Détection de clauses essentielles manquantes
- **Détection d'anomalies** : Identification de risques et incohérences potentielles

### 3. **Sécurité et Partage**
- Authentification JWT sécurisée
- Partage de documents avec permissions granulaires
- Audit trail pour traçabilité
- Chiffrement des données sensibles

### 4. **Interface Utilisateur Moderne**
- Dashboard avec statistiques en temps réel
- Upload drag-and-drop intuitif
- Visualisation détaillée des résultats d'analyse
- Design responsive et moderne

## 🛠️ Stack Technologique

### Backend
- **FastAPI** : Framework Python moderne et performant
- **Tesseract OCR** : Moteur OCR open-source
- **OpenCV** : Traitement d'images et préprocessing
- **Pydantic** : Validation de données
- **SQLAlchemy** : ORM (prêt pour intégration base de données)
- **JWT** : Authentification sécurisée

### Frontend
- **React 18** : Bibliothèque UI moderne
- **Vite** : Build tool ultra-rapide
- **Tailwind CSS** : Framework CSS utility-first
- **React Query** : Gestion d'état serveur
- **React Router** : Navigation
- **Lucide React** : Icônes modernes

## 📋 Prérequis

- Python 3.9+
- Node.js 18+
- Tesseract OCR
  - **Windows** : [Installer Tesseract](https://github.com/UB-Mannheim/tesseract/wiki)
  - **macOS** : `brew install tesseract`
  - **Linux** : `sudo apt-get install tesseract-ocr`

## 🚀 Installation

### 1. Cloner le projet

```bash
git clone <repository-url>
cd OCR_APP
```

### 2. Configuration Backend

```bash
cd backend

# Créer un environnement virtuel
python -m venv venv

# Activer l'environnement virtuel
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Installer les dépendances
pip install -r requirements.txt

# Copier le fichier d'environnement
copy .env.example .env  # Windows
cp .env.example .env    # macOS/Linux

# Éditer .env et configurer :
# - TESSERACT_CMD_PATH (chemin vers tesseract.exe sur Windows)
# - SECRET_KEY (générer une clé secrète pour JWT)
# - OPENAI_API_KEY (optionnel, pour analyses IA avancées)
```

### 3. Configuration Frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Créer un fichier .env.local (optionnel)
echo VITE_API_URL=http://localhost:8000 > .env.local
```

## 🏃 Démarrage

### Démarrer le Backend

```bash
cd backend

# Activer l'environnement virtuel
# Windows
venv\Scripts\activate
# macOS/Linux
source venv/bin/activate

# Lancer le serveur
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Le serveur API sera disponible sur : http://localhost:8000
Documentation API : http://localhost:8000/api/docs

### Démarrer le Frontend

```bash
cd frontend
npm run dev
```

L'application sera disponible sur : http://localhost:3000

## 📖 Utilisation

### Compte Démo

- **Email** : `demo@example.com`
- **Mot de passe** : `demo123`

### Workflow Typique

1. **Connexion** : Utilisez le compte démo ou créez un nouveau compte
2. **Upload** : Glissez-déposez un document PDF ou image
3. **Analyse automatique** : Le système effectue :
   - Extraction OCR du texte
   - Classification du document
   - Extraction de métadonnées
   - Vérification de conformité
   - Détection d'anomalies
4. **Visualisation** : Consultez les résultats détaillés
5. **Partage** : Partagez le document avec d'autres utilisateurs (fonctionnalité à venir)

## 🏗️ Architecture

```
OCR_APP/
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       ├── auth.py          # Authentification
│   │   │       ├── documents.py     # Gestion documents
│   │   │       ├── analysis.py      # Endpoints d'analyse
│   │   │       └── sharing.py       # Partage sécurisé
│   │   ├── core/
│   │   │   ├── config.py           # Configuration
│   │   │   └── security.py         # Sécurité JWT
│   │   ├── services/
│   │   │   ├── ocr_service.py      # Service OCR
│   │   │   └── document_analyzer.py # Analyse de documents
│   │   └── main.py                 # Point d'entrée FastAPI
│   ├── requirements.txt
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── api/                    # Clients API
│   │   ├── components/             # Composants réutilisables
│   │   ├── pages/                  # Pages de l'application
│   │   └── App.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md
```

## 🔒 Sécurité

- **Authentification JWT** : Tokens sécurisés avec expiration
- **Hachage de mots de passe** : Bcrypt pour stockage sécurisé
- **Validation des fichiers** : Types et tailles vérifiés
- **CORS configuré** : Origines autorisées seulement
- **Prêt pour chiffrement** : Architecture extensible pour AES-256

## 🧪 Tests

### Tester l'API

```bash
# Health check
curl http://localhost:8000/api/health

# Documentation interactive
# Ouvrir http://localhost:8000/api/docs dans le navigateur
```

### Tester avec un document

1. Utilisez l'interface web pour uploader un document
2. Ou utilisez curl :

```bash
curl -X POST "http://localhost:8000/api/v1/documents/upload" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -F "file=@document.pdf"
```

## 🚧 Améliorations Futures

- [ ] Intégration base de données PostgreSQL
- [ ] Chiffrement AES-256 des documents stockés
- [ ] Certification blockchain des documents
- [ ] Intégration APIs externes (Google Drive, Dropbox)
- [ ] Signature électronique
- [ ] KYC automatisé
- [ ] Tests unitaires et d'intégration
- [ ] CI/CD pipeline
- [ ] Déploiement cloud (AWS/Azure)
- [ ] Analytics et reporting avancés

## 📝 Points Techniques Démonstrés

### Backend
- Architecture REST API moderne avec FastAPI
- Services modulaires et réutilisables
- Gestion d'erreurs robuste
- Validation de données avec Pydantic
- Authentification sécurisée JWT
- Traitement asynchrone des fichiers
- Préprocessing d'images pour améliorer OCR

### Frontend
- Architecture React moderne avec hooks
- State management avec React Query
- Routing avec React Router
- UI/UX moderne et responsive
- Gestion d'erreurs et loading states
- Optimistic updates
- Accessibilité (ARIA labels, keyboard navigation)

## 🎓 Conformité avec le Profil KeyCertify

Cette application démontre :

✅ **Backend Python** (FastAPI) - Architecture robuste et scalable  
✅ **Frontend React** - Interface moderne et intuitive  
✅ **Sécurité** - Authentification, validation, prêt pour chiffrement  
✅ **APIs REST** - Architecture API bien structurée  
✅ **Base de données** - Prêt pour intégration PostgreSQL  
✅ **Cloud-ready** - Architecture extensible pour déploiement cloud  
✅ **IA/ML** - Intégration OCR et analyse intelligente  
✅ **LegalTech** - Focus sur documents légaux et conformité  

## 📄 Licence

Ce projet est un projet de démonstration pour une candidature.

## 👤 Auteur

Projet développé pour démontrer les compétences techniques dans le domaine LegalTech.

---

**Note** : Ce projet est un MVP fonctionnel conçu pour impressionner lors d'entretiens techniques. Il peut être facilement étendu avec les fonctionnalités avancées mentionnées ci-dessus.

