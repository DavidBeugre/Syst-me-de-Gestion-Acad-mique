import express from 'express';
import cors from 'cors';
import db from './database.js';
import './init-db.js';

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// ============= ROUTES COLLÈGES =============
app.get('/api/colleges', (req, res) => {
  try {
    const colleges = db.prepare('SELECT * FROM college ORDER BY nom').all();
    res.json(colleges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/colleges', (req, res) => {
  try {
    const { nom, site_internet } = req.body;
    const result = db.prepare('INSERT INTO college (nom, site_internet) VALUES (?, ?)').run(nom, site_internet);
    res.status(201).json({ id: result.lastInsertRowid, nom, site_internet });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES DÉPARTEMENTS =============
app.get('/api/departements', (req, res) => {
  try {
    const departements = db.prepare(`
      SELECT d.*, c.nom as college_nom, 
             e.nom as responsable_nom, e.prenom as responsable_prenom
      FROM departement d
      LEFT JOIN college c ON d.college_id = c.id
      LEFT JOIN enseignant e ON d.responsable_id = e.id
      ORDER BY d.nom
    `).all();
    res.json(departements);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/departements', (req, res) => {
  try {
    const { nom, college_id, responsable_id } = req.body;
    const result = db.prepare('INSERT INTO departement (nom, college_id, responsable_id) VALUES (?, ?, ?)').run(
      nom,
      college_id,
      responsable_id || null
    );
    res.status(201).json({ id: result.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES MATIÈRES =============
app.get('/api/matieres', (req, res) => {
  try {
    const matieres = db.prepare(`
      SELECT m.*, d.nom as departement_nom
      FROM matiere m
      LEFT JOIN departement d ON m.departement_id = d.id
      ORDER BY m.nom
    `).all();
    res.json(matieres);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/matieres', (req, res) => {
  try {
    const { nom, salle, nombre_places, departement_id } = req.body;
    const result = db.prepare('INSERT INTO matiere (nom, salle, nombre_places, departement_id) VALUES (?, ?, ?, ?)').run(
      nom,
      salle,
      nombre_places,
      departement_id
    );
    res.status(201).json({ id: result.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES ENSEIGNANTS =============
app.get('/api/enseignants', (req, res) => {
  try {
    const enseignants = db.prepare(`
      SELECT e.*, m.nom as matiere_nom, d.nom as departement_nom
      FROM enseignant e
      LEFT JOIN matiere m ON e.matiere_id = m.id
      LEFT JOIN departement d ON e.departement_id = d.id
      ORDER BY e.nom, e.prenom
    `).all();
    res.json(enseignants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/enseignants/:id', (req, res) => {
  try {
    const enseignant = db.prepare(`
      SELECT e.*, m.nom as matiere_nom, d.nom as departement_nom
      FROM enseignant e
      LEFT JOIN matiere m ON e.matiere_id = m.id
      LEFT JOIN departement d ON e.departement_id = d.id
      WHERE e.id = ?
    `).get(req.params.id);
    
    if (!enseignant) {
      return res.status(404).json({ error: 'Enseignant non trouvé' });
    }
    res.json(enseignant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/enseignants', (req, res) => {
  try {
    const { nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id } = req.body;
    const result = db.prepare(`
      INSERT INTO enseignant (nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `).run(nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id);
    
    res.status(201).json({ id: result.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/enseignants/:id', (req, res) => {
  try {
    const { nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id } = req.body;
    const result = db.prepare(`
      UPDATE enseignant 
      SET nom = ?, prenom = ?, telephone = ?, email = ?, date_prise_fonction = ?, 
          indice = ?, matiere_id = ?, departement_id = ?
      WHERE id = ?
    `).run(nom, prenom, telephone, email, date_prise_fonction, indice, matiere_id, departement_id, req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Enseignant non trouvé' });
    }
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/enseignants/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM enseignant WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Enseignant non trouvé' });
    }
    res.json({ message: 'Enseignant supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES ÉTUDIANTS =============
app.get('/api/etudiants', (req, res) => {
  try {
    const etudiants = db.prepare(`
      SELECT e.*, c.nom as college_nom
      FROM etudiant e
      LEFT JOIN college c ON e.college_id = c.id
      ORDER BY e.nom, e.prenom
    `).all();
    res.json(etudiants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/etudiants/:id', (req, res) => {
  try {
    const etudiant = db.prepare(`
      SELECT e.*, c.nom as college_nom
      FROM etudiant e
      LEFT JOIN college c ON e.college_id = c.id
      WHERE e.id = ?
    `).get(req.params.id);
    
    if (!etudiant) {
      return res.status(404).json({ error: 'Étudiant non trouvé' });
    }
    res.json(etudiant);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/etudiants', (req, res) => {
  try {
    const { nom, prenom, telephone, email, annee_entree, college_id } = req.body;
    const result = db.prepare(`
      INSERT INTO etudiant (nom, prenom, telephone, email, annee_entree, college_id)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(nom, prenom, telephone, email, annee_entree, college_id);
    
    res.status(201).json({ id: result.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/etudiants/:id', (req, res) => {
  try {
    const { nom, prenom, telephone, email, annee_entree, college_id } = req.body;
    const result = db.prepare(`
      UPDATE etudiant 
      SET nom = ?, prenom = ?, telephone = ?, email = ?, annee_entree = ?, college_id = ?
      WHERE id = ?
    `).run(nom, prenom, telephone, email, annee_entree, college_id, req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Étudiant non trouvé' });
    }
    res.json({ id: req.params.id, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/etudiants/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM etudiant WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Étudiant non trouvé' });
    }
    res.json({ message: 'Étudiant supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES NOTES =============
app.get('/api/notes', (req, res) => {
  try {
    const notes = db.prepare(`
      SELECT n.*, 
             e.nom as etudiant_nom, e.prenom as etudiant_prenom,
             m.nom as matiere_nom
      FROM note n
      LEFT JOIN etudiant e ON n.etudiant_id = e.id
      LEFT JOIN matiere m ON n.matiere_id = m.id
      ORDER BY e.nom, e.prenom, m.nom
    `).all();
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/etudiants/:id/notes', (req, res) => {
  try {
    const notes = db.prepare(`
      SELECT n.*, m.nom as matiere_nom, m.departement_id
      FROM note n
      LEFT JOIN matiere m ON n.matiere_id = m.id
      WHERE n.etudiant_id = ?
      ORDER BY m.nom
    `).all(req.params.id);
    res.json(notes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/notes', (req, res) => {
  try {
    const { etudiant_id, matiere_id, note } = req.body;
    const result = db.prepare(`
      INSERT INTO note (etudiant_id, matiere_id, note)
      VALUES (?, ?, ?)
      ON CONFLICT(etudiant_id, matiere_id) 
      DO UPDATE SET note = excluded.note
    `).run(etudiant_id, matiere_id, note);
    
    res.status(201).json({ id: result.lastInsertRowid, ...req.body });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/notes/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM note WHERE id = ?').run(req.params.id);
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Note non trouvée' });
    }
    res.json({ message: 'Note supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============= ROUTES STATISTIQUES =============

// Moyenne par matière
app.get('/api/stats/matiere/:id/moyenne', (req, res) => {
  try {
    const result = db.prepare(`
      SELECT AVG(note) as moyenne, COUNT(*) as nombre_notes
      FROM note
      WHERE matiere_id = ?
    `).get(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Moyenne par département
app.get('/api/stats/departement/:id/moyenne', (req, res) => {
  try {
    const result = db.prepare(`
      SELECT AVG(n.note) as moyenne, COUNT(*) as nombre_notes
      FROM note n
      INNER JOIN matiere m ON n.matiere_id = m.id
      WHERE m.departement_id = ?
    `).get(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Moyenne générale d'un étudiant
app.get('/api/stats/etudiant/:id/moyenne', (req, res) => {
  try {
    const result = db.prepare(`
      SELECT AVG(note) as moyenne, COUNT(*) as nombre_notes
      FROM note
      WHERE etudiant_id = ?
    `).get(req.params.id);
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Matières non notées pour un étudiant
app.get('/api/stats/etudiant/:id/matieres-non-notees', (req, res) => {
  try {
    const matieres = db.prepare(`
      SELECT m.id, m.nom, m.salle, d.nom as departement_nom
      FROM matiere m
      LEFT JOIN departement d ON m.departement_id = d.id
      WHERE m.id NOT IN (
        SELECT matiere_id FROM note WHERE etudiant_id = ?
      )
      ORDER BY m.nom
    `).all(req.params.id);
    res.json(matieres);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Dashboard stats
app.get('/api/stats/dashboard', (req, res) => {
  try {
    const stats = {
      total_colleges: db.prepare('SELECT COUNT(*) as count FROM college').get().count,
      total_departements: db.prepare('SELECT COUNT(*) as count FROM departement').get().count,
      total_enseignants: db.prepare('SELECT COUNT(*) as count FROM enseignant').get().count,
      total_etudiants: db.prepare('SELECT COUNT(*) as count FROM etudiant').get().count,
      total_matieres: db.prepare('SELECT COUNT(*) as count FROM matiere').get().count,
      moyenne_generale: db.prepare('SELECT AVG(note) as moyenne FROM note').get().moyenne
    };
    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📊 API disponible sur http://localhost:${PORT}/api`);
});
