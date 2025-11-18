# Installation de Poppler pour Windows

Poppler est requis pour le traitement des fichiers PDF avec OCR.

## Installation rapide (Windows)

### Option 1 : Installation manuelle (Recommandé)

1. **Télécharger Poppler :**
   - Allez sur : https://github.com/oschwartz10612/poppler-windows/releases/
   - Téléchargez la dernière version (ex: `Release-24.08.0-0.zip`)

2. **Extraire l'archive :**
   - Extrayez le fichier ZIP dans un dossier (ex: `C:\poppler`)
   - Vous devriez avoir un dossier `poppler-XX.XX.X` avec un sous-dossier `Library`

3. **Ajouter au PATH :**
   - Ouvrez "Variables d'environnement" dans Windows
   - Méthode 1 : Recherchez "Variables d'environnement" dans le menu Démarrer
   - Méthode 2 : Panneau de configuration → Système → Paramètres système avancés → Variables d'environnement
   
   - Dans "Variables système", trouvez `Path` et cliquez sur "Modifier"
   - Cliquez sur "Nouveau"
   - Ajoutez le chemin vers le dossier `bin` : `C:\poppler\poppler-XX.XX.X\Library\bin`
   - Cliquez sur "OK" pour sauvegarder

4. **Vérifier l'installation :**
   - Ouvrez un nouveau terminal PowerShell (important : doit être nouveau pour charger le nouveau PATH)
   - Exécutez : `pdftoppm -h`
   - Si cela affiche l'aide de pdftoppm, Poppler est correctement installé !

### Option 2 : Utiliser Chocolatey (si installé)

```powershell
choco install poppler
```

### Option 3 : Utiliser Scoop (si installé)

```powershell
scoop install poppler
```

## Alternative : Définir POPPLER_PATH dans .env

Si vous ne voulez pas modifier le PATH système, vous pouvez définir le chemin directement dans le fichier `.env` :

1. Trouvez le chemin vers le dossier `bin` de poppler (ex: `C:\poppler\poppler-24.08.0\Library\bin`)
2. Ajoutez dans `backend/.env` :
   ```
   POPPLER_PATH=C:\poppler\poppler-24.08.0\Library\bin
   ```

3. Modifiez le code pour utiliser cette variable (voir ci-dessous)

## Vérification après installation

Après avoir installé Poppler et redémarré le serveur backend :

1. Ouvrez un nouveau terminal PowerShell
2. Testez : `pdftoppm -h`
3. Redémarrez le serveur backend : `python run.py`
4. Essayez d'uploader un PDF depuis l'interface web

## Dépannage

**Erreur "poppler not found" :**
- Vérifiez que vous avez bien ajouté le dossier `bin` au PATH (pas le dossier `Library`)
- Redémarrez le terminal après modification du PATH
- Redémarrez le serveur backend

**Le PATH ne fonctionne pas :**
- Utilisez l'option avec POPPLER_PATH dans `.env`
- Ou utilisez le chemin complet dans le code Python

## Note

Poppler est seulement nécessaire pour les fichiers PDF. Les images (PNG, JPG, etc.) fonctionnent sans Poppler.

