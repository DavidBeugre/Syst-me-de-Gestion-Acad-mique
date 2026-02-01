# UICI_ISN - Système de Gestion Académique

Application complète de gestion académique développée avec React, TypeScript, Vite, TailwindCSS, DaisyUI pour le frontend et Node.js, Express, SQLite pour le backend.

## 📋 Fonctionnalités

### Gestion des Entités
- **Collèges** : Gestion des établissements avec leurs sites internet
- **Départements** : Organisation par départements avec responsables
- **Matières** : Gestion des matières avec salles et capacités
- **Enseignants** : Profils complets avec matières et départements
- **Étudiants** : Gestion des inscrits avec informations complètes
- **Notes** : Système de notation par matière

### Statistiques et Analyses
- Moyenne par matière
- Moyenne par département
- Moyenne générale d'un étudiant
- Liste des matières non notées par étudiant
- Tableau de bord avec statistiques globales

### Fonctionnalités Avancées
- Impression de fiches signalétiques (enseignants et étudiants)
- Interface responsive et moderne
- Animations et transitions fluides
- Thème académique professionnel

## 🚀 Installation

### Prérequis
- Node.js 18+ et npm
- Git

### Backend

```bash
cd backend
npm install
npm start
```

Le serveur backend démarre sur `http://localhost:3000`

### Frontend

```bash
cd frontend
npm install
npm run dev
```

L'application frontend démarre sur `http://localhost:5173`

## 🗄️ Structure de la Base de Données

### Tables
- **college** : Informations sur les collèges
- **departement** : Départements avec liens vers collèges et responsables
- **matiere** : Matières avec salles et capacités
- **enseignant** : Enseignants avec matières et départements
- **etudiant** : Étudiants inscrits
- **note** : Notes des étudiants par matière

### Relations
- Un collège a plusieurs départements
- Un département appartient à un collège et a un responsable (enseignant)
- Une matière appartient à un département
- Un enseignant enseigne une matière et appartient à un département
- Un étudiant est inscrit dans un collège
- Une note lie un étudiant à une matière

## 📊 API Endpoints

### Collèges
- `GET /api/colleges` - Liste des collèges
- `POST /api/colleges` - Créer un collège

### Départements
- `GET /api/departements` - Liste des départements
- `POST /api/departements` - Créer un département

### Matières
- `GET /api/matieres` - Liste des matières
- `POST /api/matieres` - Créer une matière

### Enseignants
- `GET /api/enseignants` - Liste des enseignants
- `GET /api/enseignants/:id` - Détails d'un enseignant
- `POST /api/enseignants` - Créer un enseignant
- `PUT /api/enseignants/:id` - Modifier un enseignant
- `DELETE /api/enseignants/:id` - Supprimer un enseignant

### Étudiants
- `GET /api/etudiants` - Liste des étudiants
- `GET /api/etudiants/:id` - Détails d'un étudiant
- `POST /api/etudiants` - Créer un étudiant
- `PUT /api/etudiants/:id` - Modifier un étudiant
- `DELETE /api/etudiants/:id` - Supprimer un étudiant

### Notes
- `GET /api/notes` - Liste des notes
- `GET /api/etudiants/:id/notes` - Notes d'un étudiant
- `POST /api/notes` - Ajouter/Modifier une note
- `DELETE /api/notes/:id` - Supprimer une note

### Statistiques
- `GET /api/stats/dashboard` - Statistiques générales
- `GET /api/stats/matiere/:id/moyenne` - Moyenne d'une matière
- `GET /api/stats/departement/:id/moyenne` - Moyenne d'un département
- `GET /api/stats/etudiant/:id/moyenne` - Moyenne d'un étudiant
- `GET /api/stats/etudiant/:id/matieres-non-notees` - Matières non notées

## 🎨 Technologies Utilisées

### Frontend
- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool rapide
- **TailwindCSS** - Framework CSS utility-first
- **DaisyUI** - Composants UI pour Tailwind
- **React Router** - Navigation
- **Axios** - Client HTTP

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **Better-SQLite3** - Base de données SQLite
- **CORS** - Cross-Origin Resource Sharing

## 🎯 Design et UX

L'application utilise un thème académique professionnel avec :
- Typographie élégante (Playfair Display + Source Sans Pro)
- Palette de couleurs sophistiquée (bleu académique + or)
- Animations fluides et transitions
- Cards avec effet hover
- Interface responsive
- Composants modernes avec DaisyUI

## 📝 Notes de Développement

### Données de Test
La base de données est automatiquement initialisée avec des données de test au premier démarrage :
- 1 collège
- 2 départements
- 3 matières
- 3 enseignants
- 2 étudiants
- 3 notes

### Contraintes
- Un enseignant ne peut enseigner qu'une seule matière
- Une matière a toujours la même salle
- Chaque note est unique par couple (étudiant, matière)
- Les notes sont comprises entre 0 et 20

## 🔧 Développement

Pour démarrer le développement :

1. Démarrez le backend dans un terminal :
```bash
cd backend
npm run dev
```

2. Démarrez le frontend dans un autre terminal :
```bash
cd frontend
npm run dev
```

3. Ouvrez votre navigateur sur `http://localhost:5173`

## 📄 Licence

Ce projet est développé dans un cadre éducatif.
