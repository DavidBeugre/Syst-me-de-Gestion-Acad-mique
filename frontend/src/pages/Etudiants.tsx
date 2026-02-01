import { useState, useEffect } from 'react';
import { etudiantService, collegeService } from '../services/api';
import type { Etudiant, College } from '../types';

const Etudiants = () => {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [colleges, setColleges] = useState<College[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    annee_entree: new Date().getFullYear(),
    college_id: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [etudRes, colRes] = await Promise.all([
        etudiantService.getAll(),
        collegeService.getAll(),
      ]);
      setEtudiants(etudRes.data);
      setColleges(colRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await etudiantService.update(editingId, formData);
      } else {
        await etudiantService.create(formData);
      }
      await loadData();
      resetForm();
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const handleEdit = (etudiant: Etudiant) => {
    setEditingId(etudiant.id);
    setFormData({
      nom: etudiant.nom,
      prenom: etudiant.prenom,
      telephone: etudiant.telephone,
      email: etudiant.email,
      annee_entree: etudiant.annee_entree,
      college_id: etudiant.college_id,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Supprimer cet étudiant ?')) {
      try {
        await etudiantService.delete(id);
        await loadData();
      } catch (error) {
        console.error('Erreur:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      annee_entree: new Date().getFullYear(),
      college_id: 0,
    });
    setEditingId(null);
    setShowModal(false);
  };

  const printFiche = (etudiant: Etudiant) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Fiche Étudiant - ${etudiant.prenom} ${etudiant.nom}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; }
              h1 { color: #334e68; border-bottom: 3px solid #d97706; padding-bottom: 10px; }
              .info { margin: 20px 0; }
              .label { font-weight: bold; color: #334e68; }
            </style>
          </head>
          <body>
            <h1>Fiche Signalétique Étudiant</h1>
            <div class="info"><span class="label">Nom:</span> ${etudiant.nom}</div>
            <div class="info"><span class="label">Prénom:</span> ${etudiant.prenom}</div>
            <div class="info"><span class="label">Téléphone:</span> ${etudiant.telephone}</div>
            <div class="info"><span class="label">Email:</span> ${etudiant.email}</div>
            <div class="info"><span class="label">Collège:</span> ${etudiant.college_nom}</div>
            <div class="info"><span class="label">Année d'entrée:</span> ${etudiant.annee_entree}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  if (loading) return <div className="flex items-center justify-center h-96"><span className="loading loading-spinner loading-lg text-academic-600"></span></div>;

  return (
    <div className="animated-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="page-title">Gestion des Étudiants</h1>
          <p className="text-academic-600 text-lg">Corps étudiant inscrit</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-academic">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nouvel Étudiant
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-academic overflow-hidden">
        <div className="overflow-x-auto">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="px-6 py-4">Nom</th>
                <th className="px-6 py-4">Prénom</th>
                <th className="px-6 py-4">Email</th>
                <th className="px-6 py-4">Téléphone</th>
                <th className="px-6 py-4">Collège</th>
                <th className="px-6 py-4">Année d'entrée</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {etudiants.map((etudiant) => (
                <tr key={etudiant.id}>
                  <td className="px-6 py-4 font-semibold">{etudiant.nom}</td>
                  <td className="px-6 py-4">{etudiant.prenom}</td>
                  <td className="px-6 py-4 text-academic-600">{etudiant.email}</td>
                  <td className="px-6 py-4">{etudiant.telephone}</td>
                  <td className="px-6 py-4">
                    <span className="badge badge-primary">{etudiant.college_nom}</span>
                  </td>
                  <td className="px-6 py-4">{etudiant.annee_entree}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => printFiche(etudiant)} className="btn btn-sm btn-ghost" title="Imprimer fiche">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                      </button>
                      <button onClick={() => handleEdit(etudiant)} className="btn btn-sm btn-info">Modifier</button>
                      <button onClick={() => handleDelete(etudiant.id)} className="btn btn-sm btn-error">Supprimer</button>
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
          <div className="modal-box max-w-2xl bg-white">
            <h3 className="font-display text-2xl font-bold text-academic-800 mb-6">
              {editingId ? 'Modifier' : 'Nouvel'} Étudiant
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Nom</span></label>
                  <input type="text" value={formData.nom} onChange={(e) => setFormData({ ...formData, nom: e.target.value })} className="input-elegant" required />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Prénom</span></label>
                  <input type="text" value={formData.prenom} onChange={(e) => setFormData({ ...formData, prenom: e.target.value })} className="input-elegant" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Email</span></label>
                  <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="input-elegant" required />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Téléphone</span></label>
                  <input type="tel" value={formData.telephone} onChange={(e) => setFormData({ ...formData, telephone: e.target.value })} className="input-elegant" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Année d'entrée</span></label>
                  <input type="number" value={formData.annee_entree} onChange={(e) => setFormData({ ...formData, annee_entree: parseInt(e.target.value) })} className="input-elegant" required />
                </div>
                <div className="form-control">
                  <label className="label"><span className="label-text font-semibold">Collège</span></label>
                  <select value={formData.college_id} onChange={(e) => setFormData({ ...formData, college_id: parseInt(e.target.value) })} className="select select-bordered w-full" required>
                    <option value={0}>Sélectionner un collège</option>
                    {colleges.map((c) => (<option key={c.id} value={c.id}>{c.nom}</option>))}
                  </select>
                </div>
              </div>
              <div className="modal-action">
                <button type="button" onClick={resetForm} className="btn">Annuler</button>
                <button type="submit" className="btn btn-academic">{editingId ? 'Modifier' : 'Créer'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Etudiants;
