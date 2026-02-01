# 🚀 Guide de Démarrage Rapide - UICI_ISN

## Installation Automatique

```bash
./install.sh
```

## Installation Manuelle

### 1. Backend
```bash
cd backend
npm install
npm start
```
Le serveur démarre sur http://localhost:3000

### 2. Frontend (dans un nouveau terminal)
```bash
cd frontend
npm install
npm run dev
```
L'application démarre sur http://localhost:5173

## 📱 Utilisation

### Accès à l'application
Ouvrez votre navigateur sur : **http://localhost:5173**

### Navigation
- **Tableau de bord** : Vue d'ensemble des statistiques
- **Collèges** : Structure académique (collèges, départements, matières)
- **Enseignants** : Gestion du corps professoral
- **Étudiants** : Gestion des étudiants inscrits
- **Notes** : Attribution et gestion des notes
- **Statistiques** : Moyennes et analyses détaillées

### Fonctionnalités Principales

#### Gestion des Enseignants
- Créer, modifier, supprimer des enseignants
- Attribuer des matières et départements
- Imprimer les fiches signalétiques

#### Gestion des Étudiants
- Créer, modifier, supprimer des étudiants
- Consulter les informations complètes
- Imprimer les fiches signalétiques

#### Gestion des Notes
- Ajouter des notes par étudiant et matière
- Une seule note par matière et par étudiant
- Notes de 0 à 20

#### Statistiques
- **Par étudiant** : Moyenne générale + matières non notées
- **Par matière** : Moyenne de la classe
- **Par département** : Moyenne globale du département

## 🗄️ Données de Test

L'application est pré-chargée avec des données de test :
- 1 collège : "Collège Excellence"
- 2 départements : Sciences, Lettres
- 3 matières : Mathématiques, Physique, Français
- 3 enseignants
- 2 étudiants
- 3 notes

## 🔍 API Testing

Pour tester l'API directement :

```bash
# Obtenir tous les enseignants
curl http://localhost:3000/api/enseignants

# Obtenir les statistiques du dashboard
curl http://localhost:3000/api/stats/dashboard
```

## 🎨 Personnalisation

### Modifier le thème
Éditez `frontend/tailwind.config.js` pour changer les couleurs et le thème.

### Ajouter des fonctionnalités
1. Backend : Ajoutez des routes dans `backend/server.js`
2. Frontend : Créez de nouveaux composants dans `frontend/src/components/` ou pages dans `frontend/src/pages/`

## 🐛 Dépannage

### Le backend ne démarre pas
- Vérifiez que le port 3000 est disponible
- Supprimez `node_modules` et réinstallez : `rm -rf node_modules && npm install`

### Le frontend ne démarre pas
- Vérifiez que le port 5173 est disponible
- Supprimez `node_modules` et réinstallez
- Vérifiez que le backend est démarré

### Erreur de connexion API
- Assurez-vous que le backend est démarré sur le port 3000
- Vérifiez la configuration du proxy dans `frontend/vite.config.ts`

## 📞 Support

Pour toute question ou problème, consultez le README.md principal pour plus de détails.

## ✨ Fonctionnalités Avancées

- **Impression** : Cliquez sur l'icône d'impression pour générer une fiche signalétique
- **Recherche** : Utilisez les sélecteurs pour filtrer les données
- **Validation** : Tous les formulaires sont validés côté client et serveur
- **Responsive** : L'application s'adapte à tous les écrans

Bon développement ! 🎓
