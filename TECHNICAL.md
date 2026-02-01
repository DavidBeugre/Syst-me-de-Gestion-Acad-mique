# Documentation Technique - UICI_ISN

## Architecture du Projet

### Structure des Dossiers

```
uici-isn-app/
├── backend/
│   ├── database.js          # Configuration SQLite
│   ├── init-db.js          # Initialisation et seed de la DB
│   ├── server.js           # Serveur Express et routes API
│   ├── package.json        # Dépendances backend
│   └── .env.example        # Variables d'environnement
│
├── frontend/
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   │   └── Navbar.tsx
│   │   ├── pages/          # Pages de l'application
│   │   │   ├── Dashboard.tsx
│   │   │   ├── Colleges.tsx
│   │   │   ├── Enseignants.tsx
│   │   │   ├── Etudiants.tsx
│   │   │   ├── Notes.tsx
│   │   │   └── Statistiques.tsx
│   │   ├── services/       # Services API
│   │   │   └── api.ts
│   │   ├── types/          # Types TypeScript
│   │   │   └── index.ts
│   │   ├── App.tsx         # Composant principal
│   │   ├── main.tsx        # Point d'entrée
│   │   └── index.css       # Styles globaux
│   ├── index.html
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── package.json
│
├── README.md
├── QUICKSTART.md
├── install.sh
└── .gitignore
```

## Stack Technique

### Backend

#### Node.js + Express
- **Version**: Node 18+
- **Framework**: Express 4.x
- **Base de données**: SQLite avec better-sqlite3
- **CORS**: Activé pour le développement

#### Structure de la Base de Données

**college**
- id (PRIMARY KEY)
- nom (TEXT)
- site_internet (TEXT)
- created_at (DATETIME)

**departement**
- id (PRIMARY KEY)
- nom (TEXT)
- college_id (FOREIGN KEY → college.id)
- responsable_id (FOREIGN KEY → enseignant.id)
- created_at (DATETIME)

**matiere**
- id (PRIMARY KEY)
- nom (TEXT)
- salle (TEXT)
- nombre_places (INTEGER)
- departement_id (FOREIGN KEY → departement.id)
- created_at (DATETIME)

**enseignant**
- id (PRIMARY KEY)
- nom (TEXT)
- prenom (TEXT)
- telephone (TEXT)
- email (TEXT UNIQUE)
- date_prise_fonction (DATE)
- indice (INTEGER)
- matiere_id (FOREIGN KEY → matiere.id)
- departement_id (FOREIGN KEY → departement.id)
- created_at (DATETIME)

**etudiant**
- id (PRIMARY KEY)
- nom (TEXT)
- prenom (TEXT)
- telephone (TEXT)
- email (TEXT UNIQUE)
- annee_entree (INTEGER)
- college_id (FOREIGN KEY → college.id)
- created_at (DATETIME)

**note**
- id (PRIMARY KEY)
- etudiant_id (FOREIGN KEY → etudiant.id)
- matiere_id (FOREIGN KEY → matiere.id)
- note (REAL, CHECK: 0-20)
- date_evaluation (DATE)
- created_at (DATETIME)
- UNIQUE(etudiant_id, matiere_id)

### Frontend

#### React + TypeScript
- **Framework**: React 18
- **Language**: TypeScript 5
- **Build Tool**: Vite 5
- **Routing**: React Router 6
- **HTTP Client**: Axios

#### Styling
- **CSS Framework**: TailwindCSS 3
- **Component Library**: DaisyUI 4
- **Fonts**: 
  - Display: Playfair Display
  - Body: Source Sans Pro

#### Thème
- **Palette principale**: Bleu académique (#334e68 - #102a43)
- **Accent**: Or (#d97706 - #78350f)
- **Animations**: Transitions CSS personnalisées
- **Responsive**: Mobile-first design

## Flux de Données

### Client → Server
1. Composant React effectue une action (ex: création d'enseignant)
2. Appel du service API correspondant (enseignantService.create)
3. Axios envoie une requête HTTP POST à l'API
4. Express reçoit et valide les données
5. Better-SQLite3 insère dans la base de données
6. Réponse JSON renvoyée au client
7. État React mis à jour
8. Interface utilisateur rafraîchie

### Server → Client
1. Composant React se monte (useEffect)
2. Appel du service API (ex: enseignantService.getAll)
3. Axios envoie une requête HTTP GET
4. Express interroge la base de données
5. Données formatées et renvoyées en JSON
6. État React mis à jour avec les données
7. Composants rendus avec les nouvelles données

## Sécurité

### Validation
- **Client**: Validation HTML5 + TypeScript types
- **Server**: Validation des types de données
- **Database**: Contraintes de clés étrangères et UNIQUE

### Sanitization
- Les inputs sont automatiquement échappés par SQLite
- Utilisation de requêtes préparées (prepared statements)

### CORS
- Configuré pour accepter uniquement http://localhost:5173 en développement
- À restreindre en production

## Performance

### Frontend
- **Code splitting**: Vite gère automatiquement
- **Lazy loading**: Routes chargées à la demande
- **Optimisation des images**: À implémenter si nécessaire
- **Caching**: Axios interceptors peuvent être ajoutés

### Backend
- **Index database**: À ajouter sur les colonnes fréquemment recherchées
- **Connection pooling**: SQLite ne nécessite pas de pooling
- **Compression**: À ajouter avec compression middleware

## Testing

### Recommandations
- **Backend**: Jest + Supertest pour les routes API
- **Frontend**: Vitest + React Testing Library
- **E2E**: Playwright ou Cypress

### Exemple de test API
```javascript
describe('GET /api/enseignants', () => {
  it('should return all teachers', async () => {
    const response = await request(app).get('/api/enseignants');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });
});
```

## Déploiement

### Production Checklist
- [ ] Configurer les variables d'environnement
- [ ] Activer HTTPS
- [ ] Restreindre CORS aux domaines autorisés
- [ ] Ajouter la compression
- [ ] Configurer les logs
- [ ] Ajouter un reverse proxy (nginx)
- [ ] Mettre en place des sauvegardes de la DB
- [ ] Configurer le monitoring

### Hébergement Recommandé
- **Backend**: Heroku, Railway, Render
- **Frontend**: Vercel, Netlify, Cloudflare Pages
- **Base de données**: SQLite file ou migrer vers PostgreSQL

## Évolutions Possibles

### Court terme
- Authentification et autorisation (JWT)
- Upload de photos pour enseignants/étudiants
- Export des données en PDF/Excel
- Recherche et filtres avancés

### Moyen terme
- Dashboard avec graphiques (Chart.js, Recharts)
- Système de notifications
- Emploi du temps
- Gestion des absences

### Long terme
- Application mobile (React Native)
- API GraphQL
- Messagerie interne
- Plateforme de cours en ligne

## Maintenance

### Mise à jour des dépendances
```bash
# Vérifier les mises à jour
npm outdated

# Mettre à jour
npm update

# Mise à jour majeure
npx npm-check-updates -u
npm install
```

### Sauvegarde de la base de données
```bash
# Copier le fichier SQLite
cp backend/database.sqlite backup/database-$(date +%Y%m%d).sqlite
```

### Logs
Les logs sont affichés dans la console. Pour la production, utiliser:
- Winston ou Pino pour les logs structurés
- Sentry pour le tracking des erreurs

## Contact et Support

Pour toute question technique:
- Documentation complète: README.md
- Guide rapide: QUICKSTART.md
- Issues: À créer sur le repository Git

---

**Version**: 1.0.0  
**Dernière mise à jour**: 2026-02-01
