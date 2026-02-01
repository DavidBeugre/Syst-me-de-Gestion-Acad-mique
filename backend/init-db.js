import db from './database.js';

// Création des tables
const initDatabase = () => {
  // Table Collège
  db.exec(`
    CREATE TABLE IF NOT EXISTS college (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      site_internet TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Table Département
  db.exec(`
    CREATE TABLE IF NOT EXISTS departement (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      college_id INTEGER NOT NULL,
      responsable_id INTEGER,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (college_id) REFERENCES college(id) ON DELETE CASCADE
    )
  `);

  // Table Matière
  db.exec(`
    CREATE TABLE IF NOT EXISTS matiere (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      salle TEXT NOT NULL,
      nombre_places INTEGER NOT NULL,
      departement_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (departement_id) REFERENCES departement(id) ON DELETE CASCADE
    )
  `);

  // Table Enseignant
  db.exec(`
    CREATE TABLE IF NOT EXISTS enseignant (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      prenom TEXT NOT NULL,
      telephone TEXT,
      email TEXT UNIQUE NOT NULL,
      date_prise_fonction DATE NOT NULL,
      indice INTEGER NOT NULL,
      matiere_id INTEGER NOT NULL,
      departement_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (matiere_id) REFERENCES matiere(id),
      FOREIGN KEY (departement_id) REFERENCES departement(id) ON DELETE CASCADE
    )
  `);

  // Table Étudiant
  db.exec(`
    CREATE TABLE IF NOT EXISTS etudiant (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nom TEXT NOT NULL,
      prenom TEXT NOT NULL,
      telephone TEXT,
      email TEXT UNIQUE NOT NULL,
      annee_entree INTEGER NOT NULL,
      college_id INTEGER NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (college_id) REFERENCES college(id) ON DELETE CASCADE
    )
  `);

  // Table Note (relation entre étudiant et matière)
  db.exec(`
    CREATE TABLE IF NOT EXISTS note (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      etudiant_id INTEGER NOT NULL,
      matiere_id INTEGER NOT NULL,
      note REAL CHECK(note >= 0 AND note <= 20),
      date_evaluation DATE DEFAULT (date('now')),
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (etudiant_id) REFERENCES etudiant(id) ON DELETE CASCADE,
      FOREIGN KEY (matiere_id) REFERENCES matiere(id) ON DELETE CASCADE,
      UNIQUE(etudiant_id, matiere_id)
    )
  `);

  // Ajouter la contrainte de clé étrangère pour le responsable
  db.exec(`
    CREATE TRIGGER IF NOT EXISTS check_responsable_departement
    BEFORE INSERT ON departement
    BEGIN
      SELECT CASE
        WHEN NEW.responsable_id IS NOT NULL 
        AND NOT EXISTS (SELECT 1 FROM enseignant WHERE id = NEW.responsable_id)
        THEN RAISE(ABORT, 'Le responsable doit être un enseignant existant')
      END;
    END;
  `);

  console.log('✅ Base de données initialisée avec succès');
};

// Fonction pour insérer des données de test
const seedDatabase = () => {
  const college = db.prepare('INSERT INTO college (nom, site_internet) VALUES (?, ?)').run(
    'Collège Excellence',
    'https://college-excellence.edu'
  );

  const dept1 = db.prepare('INSERT INTO departement (nom, college_id) VALUES (?, ?)').run(
    'Sciences',
    college.lastInsertRowid
  );

  const dept2 = db.prepare('INSERT INTO departement (nom, college_id) VALUES (?, ?)').run(
    'Lettres',
    college.lastInsertRowid
  );

  // Matières
  const matiere1 = db.prepare('INSERT INTO matiere (nom, salle, nombre_places, departement_id) VALUES (?, ?, ?, ?)').run(
    'Mathématiques',
    'Salle A101',
    30,
    dept1.lastInsertRowid
  );

  const matiere2 = db.prepare('INSERT INTO matiere (nom, salle, nombre_places, departement_id) VALUES (?, ?, ?, ?)').run(
    'Physique',
    'Salle A102',
    25,
    dept1.lastInsertRowid
  );

  const matiere3 = db.prepare('INSERT INTO matiere (nom, salle, nombre_places, departement_id) VALUES (?, ?, ?, ?)').run(
    'Français',
    'Salle B201',
    28,
    dept2.lastInsertRowid
  );

  // Enseignants
  const ens1 = db.prepare(`
    INSERT INTO enseignant (nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'Dupont',
    'Marie',
    '0123456789',
    'marie.dupont@college.edu',
    '2020-09-01',
    450,
    matiere1.lastInsertRowid,
    dept1.lastInsertRowid
  );

  db.prepare(`
    INSERT INTO enseignant (nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'Martin',
    'Pierre',
    '0123456788',
    'pierre.martin@college.edu',
    '2019-09-01',
    480,
    matiere2.lastInsertRowid,
    dept1.lastInsertRowid
  );

  db.prepare(`
    INSERT INTO enseignant (nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    'Bernard',
    'Sophie',
    '0123456787',
    'sophie.bernard@college.edu',
    '2021-09-01',
    420,
    matiere3.lastInsertRowid,
    dept2.lastInsertRowid
  );

  // Mettre à jour les responsables
  db.prepare('UPDATE departement SET responsable_id = ? WHERE id = ?').run(ens1.lastInsertRowid, dept1.lastInsertRowid);

  // Étudiants
  const etud1 = db.prepare(`
    INSERT INTO etudiant (nom, prenom, telephone, email, annee_entree, college_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    'Durand',
    'Léa',
    '0612345678',
    'lea.durand@student.edu',
    2023,
    college.lastInsertRowid
  );

  const etud2 = db.prepare(`
    INSERT INTO etudiant (nom, prenom, telephone, email, annee_entree, college_id)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(
    'Petit',
    'Lucas',
    '0612345679',
    'lucas.petit@student.edu',
    2023,
    college.lastInsertRowid
  );

  // Notes
  db.prepare('INSERT INTO note (etudiant_id, matiere_id, note) VALUES (?, ?, ?)').run(
    etud1.lastInsertRowid,
    matiere1.lastInsertRowid,
    15.5
  );

  db.prepare('INSERT INTO note (etudiant_id, matiere_id, note) VALUES (?, ?, ?)').run(
    etud1.lastInsertRowid,
    matiere2.lastInsertRowid,
    14.0
  );

  db.prepare('INSERT INTO note (etudiant_id, matiere_id, note) VALUES (?, ?, ?)').run(
    etud2.lastInsertRowid,
    matiere1.lastInsertRowid,
    16.5
  );

  console.log('✅ Données de test insérées avec succès');
};

// Exécuter l'initialisation
initDatabase();

// Vérifier si la base est vide et insérer des données de test
const count = db.prepare('SELECT COUNT(*) as count FROM college').get();
if (count.count === 0) {
  seedDatabase();
}

export { initDatabase, seedDatabase };
