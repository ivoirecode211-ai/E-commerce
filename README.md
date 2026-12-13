# IVOIRE CODE — Boutique e-commerce

Application complète : frontend React/Vite et backend Django REST Framework avec PostgreSQL.

## 1. Démarrer le backend
Consultez `backend/README.md`. Créez la base PostgreSQL `ivoire_code`, installez les dépendances Python, copiez `.env.example` en `.env`, puis exécutez les migrations et `setup_demo`.

## 2. Démarrer le frontend
Dans un autre terminal, à la racine du dossier du projet :
```bash
npm install
npm run dev
```
Ouvrez http://localhost:5173.

## 3. Administrateur
Dans « Mon compte » :
- Identifiant : `admin@ivoirecode.ci`
- Mot de passe : `IvoireCode2026!`

L'administrateur peut ajouter, modifier et supprimer les produits. Une image peut être téléversée depuis l'ordinateur ou renseignée par URL.

## 4. Configuration
Le proxy Vite transmet `/api` et `/media` vers `http://127.0.0.1:8000`. Les paramètres PostgreSQL se trouvent dans `backend/.env`.

Avant la mise en production, changez le mot de passe de démonstration et la SECRET_KEY, désactivez DEBUG, configurez ALLOWED_HOSTS, HTTPS et CORS.
