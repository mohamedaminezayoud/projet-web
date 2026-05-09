# Projet Note

## Description

Projet Note est une application full-stack de gestion de notes personnelles. Elle permet aux utilisateurs de créer, lire, mettre à jour et supprimer des notes avec différents niveaux de priorité. L'application utilise Laravel pour le back-end API et React avec Vite pour le front-end.

## Fonctionnalités

- **Authentification utilisateur** : Inscription, connexion et déconnexion sécurisées avec Laravel Sanctum.
- **Gestion des notes** : CRUD complet des notes (Créer, Lire, Mettre à jour, Supprimer).
- **Priorités des notes** : Attribution de niveaux de priorité aux notes (Basse, Moyenne, Haute).
- **Interface utilisateur moderne** : Front-end React avec design élégant et gradient.
- **Design responsive** : Interface adaptée aux appareils mobiles et desktop.
- **UX améliorée** : Indicateurs visuels avec emojis, cartes modernes et animations fluides.

## Technologies utilisées

### Back-end
- **Laravel** : Framework PHP pour le développement back-end.
- **Laravel Sanctum** : Pour l'authentification API.
- **MySQL** : Base de données (via migrations Laravel).
- **Composer** : Gestionnaire de dépendances PHP.

### Front-end
- **React** : Bibliothèque JavaScript pour l'interface utilisateur.
- **Vite** : Outil de build rapide pour le développement.
- **React Router** : Pour la navigation côté client.
- **Axios** : Pour les requêtes HTTP vers l'API.
- **CSS Moderne** : Design avec gradient, cartes arrondies et animations fluides.

## Installation et Configuration

### Prérequis
- PHP 8.1 ou supérieur
- Composer
- Node.js et npm
- MySQL ou un autre SGBD supporté par Laravel

### Étapes d'installation

1. **Cloner le repository** :
   ```bash
   git clone <url-du-repo>
   cd projetnote
   ```

2. **Configuration du back-end** :
   - Naviguer vers le dossier back :
     ```bash
     cd back
     ```
   - Installer les dépendances PHP :
     ```bash
     composer install
     ```
   - Copier le fichier d'environnement :
     ```bash
     cp .env.example .env
     ```
   - Configurer la base de données dans `.env` :
     ```
     DB_CONNECTION=mysql
     DB_HOST=127.0.0.1
     DB_PORT=3306
     DB_DATABASE=projetnote
     DB_USERNAME=votre_username
     DB_PASSWORD=votre_password
     ```
   - Générer la clé d'application :
     ```bash
     php artisan key:generate
     ```
   - Exécuter les migrations :
     ```bash
     php artisan migrate
     ```
   - (Optionnel) Peupler la base avec des données de test :
     ```bash
     php artisan db:seed
     ```

3. **Configuration du front-end** :
   - Naviguer vers le dossier front :
     ```bash
     cd ../front
     ```
   - Installer les dépendances Node.js :
     ```bash
     npm install
     ```

## Lancement de l'application

### Back-end
- Démarrer le serveur Laravel :
  ```bash
  cd back
  php artisan serve
  ```
  Le back-end sera accessible sur `http://localhost:8000`.

### Front-end
- Démarrer le serveur de développement Vite :
  ```bash
  cd front
  npm run dev
  ```
  Le front-end sera accessible sur `http://localhost:5173` (ou le port indiqué par Vite).

## Utilisation

1. Ouvrir le front-end dans un navigateur.
2. S'inscrire ou se connecter avec vos identifiants.
3. Accéder à la page des notes pour gérer vos notes personnelles.
4. Créer, éditer, supprimer ou visualiser vos notes avec leurs priorités.

## Design et Interface

### Éléments visuels
- **Gradient Background** : Dégradé moderne du pêche au bleu ciel.
- **Cartes** : Design blanc avec ombres douces et coins arrondis (20-30px).
- **Palette de couleurs** :
  - Bleu primaire : #4A90E2
  - Vert (succès) : #22c55e
  - Rouge (danger) : #ef4444
  - Gris neutre : #64748b
- **Indicateurs de priorité** : 
  - 🔴 Haute (rouge)
  - 🟡 Moyenne (jaune)
  - 🟢 Basse (vert)

### Pages et composants
- **Connexion/Inscription** : Cartes élégantes avec formulaires responsifs.
- **Page des notes** : Grille responsive avec cartes individuelles.
- **Formulaire d'ajout** : Carte blanche avec tous les champs stylisés.
- **Mode édition** : Édition en ligne directement sur la note.

## API Endpoints

### Authentification
- `POST /api/register` : Inscription d'un nouvel utilisateur.
- `POST /api/login` : Connexion utilisateur.
- `POST /api/logout` : Déconnexion (nécessite un token).

### Notes (protégées par authentification)
- `GET /api/notes` : Récupérer toutes les notes de l'utilisateur connecté.
- `POST /api/notes` : Créer une nouvelle note.
- `PUT /api/notes/{id}` : Mettre à jour une note.
- `DELETE /api/notes/{id}` : Supprimer une note.

## Structure du projet

```
projetnote/
├── back/          # Back-end Laravel
│   ├── app/
│   ├── config/
│   ├── database/
│   ├── routes/
│   └── ...
├── front/         # Front-end React
│   ├── src/
│   ├── public/
│   └── ...
└── README.md      # Ce fichier
```

## Contribution

Les contributions sont les bienvenues ! Veuillez suivre les bonnes pratiques de développement Laravel et React.

## Licence

Ce projet est sous licence MIT.