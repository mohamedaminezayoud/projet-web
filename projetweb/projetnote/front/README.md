# Projet Note - Frontend

Frontend React avec Vite pour la gestion des notes personnelles.

## Fonctionnalités

- 🔐 **Authentification** : Inscription et connexion sécurisées
- 📝 **Gestion des notes** : Créer, lire, éditer et supprimer des notes
- ⭐ **Priorités** : Assign des niveaux de priorité (Haute, Moyenne, Basse)
- 🎨 **Design moderne** : Interface élégante avec gradient et cartes responsives
- 📱 **Responsive** : Fonctionne sur tous les appareils

## Technologies

- **React** : Bibliothèque UI
- **Vite** : Build tool et dev server
- **React Router** : Navigation côté client
- **Axios** : Client HTTP
- **CSS3** : Design et animations

## Installation

```bash
npm install
```

## Démarrage du serveur de développement

```bash
npm run dev
```

Le serveur se lancera sur `http://localhost:5173` (ou le port indiqué).

## Build pour la production

```bash
npm run build
```

## Structure du projet

```
src/
├── pages/
│   ├── Login.jsx       # Page de connexion
│   ├── Register.jsx    # Page d'inscription
│   └── NotePages.jsx   # Page des notes
├── components/
│   └── AddNote.jsx     # Formulaire d'ajout de note
├── styles/
│   ├── App.css         # Styles globaux
│   ├── Auth.css        # Styles authentification
│   └── Notes.css       # Styles notes
├── App.jsx             # Composant racine
└── main.jsx            # Point d'entrée
```

## Configuration

L'application communique avec l'API Backend sur `http://127.0.0.1:8000`. Assurez-vous que le serveur Laravel est en cours d'exécution.

## Design

Le frontend utilise un design moderne avec :
- Gradient coloré du pêche au bleu ciel
- Cartes blanches avec ombres douces
- Boutons dégradés bleus
- Indicateurs emoji pour les priorités
- Animations fluides et transitions
