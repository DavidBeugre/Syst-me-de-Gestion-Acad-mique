import { useState, useEffect } from 'react';
import { noteService, etudiantService, matiereService } from '../services/api';
import type { Note, Etudiant, Matiere } from '../types';

const Notes = () => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    etudiant_id: 0,
    matiere_id: 0,
    note: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [notesRes, etudRes, matRes] = await Promise.all([
        noteService.getAll(),
        etudiantService.getAll(),
        matiereService.getAll(),
      ]);
      setNotes(notesRes.data);
      setEtudiants(etudRes.data);
      setMatieres(matRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await noteService.create(formData);
      await loadData();
      resetForm();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (confirm('Supprimer cette note ?')) {
      try {
        await noteService.delete(id);
        await loadData();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({ etudiant_id: 0, matiere_id: 0, note: 0 });
    setShowModal(false);
  };

  const getNoteColor = (note: number) => {
    if (note >= 16) return 'text-green-600 font-bold';
    if (note >= 14) return 'text-blue-600 font-semibold';
    if (note >= 10) return 'text-orange-600';
    return 'text-red-600 font-semibold';
  };

  if (loading) return <div className="flex items-center justify-center h-96"><span className="loading loading-spinner loading-lg text-academic-600"></span></div>;

  return (
    <div className="animated-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="page-title">Gestion des Notes</h1>
          <p className="text-academic-600 text-lg">Évaluations et résultats académiques</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-academic">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Ajouter une Note
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-academic overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="px-6 py-4">Étudiant</th>
                <th className="px-6 py-4">Matière</th>
                <th className="px-6 py-4">Note / 20</th>
                <th className="px-6 py-4">Date d'évaluation</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {notes.map((note) => (
                <tr key={note.id}>
                  <td className="px-6 py-4">
                    <div className="font-semibold text-academic-800">{note.etudiant_prenom} {note.etudiant_nom}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge badge-primary">{note.matiere_nom}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-2xl ${getNoteColor(note.note)}`}>{note.note.toFixed(2)}</span>
                  </td>
                  <td className="px-6 py-4">{new Date(note.date_evaluation).toLocaleDateString('fr-FR')}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => handleDelete(note.id)} className="btn btn-sm btn-error">Supprimer</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box bg-white">
            <h3 className="font-display text-2xl font-bold text-academic-800 mb-6">Ajouter une Note</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Étudiant</span></label>
                <select value={formData.etudiant_id} onChange={(e) => setFormData({ ...formData, etudiant_id: parseInt(e.target.value) })} className="select select-bordered w-full" required>
                  <option value={0}>Sélectionner un étudiant</option>
                  {etudiants.map((e) => (<option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>))}
                </select>
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Matière</span></label>
                <select value={formData.matiere_id} onChange={(e) => setFormData({ ...formData, matiere_id: parseInt(e.target.value) })} className="select select-bordered w-full" required>
                  <option value={0}>Sélectionner une matière</option>
                  {matieres.map((m) => (<option key={m.id} value={m.id}>{m.nom}</option>))}
                </select>
              </div>
              <div className="form-control">
                <label className="label"><span className="label-text font-semibold">Note (0-20)</span></label>
                <input type="number" step="0.01" min="0" max="20" value={formData.note} onChange={(e) => setFormData({ ...formData, note: parseFloat(e.target.value) })} className="input-elegant" required />
              </div>
              <div className="modal-action">
                <button type="button" onClick={resetForm} className="btn">Annuler</button>
                <button type="submit" className="btn btn-academic">Enregistrer</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Notes;
