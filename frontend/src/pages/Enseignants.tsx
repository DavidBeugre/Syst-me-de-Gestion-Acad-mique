import { useState, useEffect } from 'react';
import { enseignantService, matiereService, departementService } from '../services/api';
import type { Enseignant, Matiere, Departement } from '../types';

const Enseignants = () => {
  const [enseignants, setEnseignants] = useState<Enseignant[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [departements, setDepartements] = useState<Departement[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    date_prise_fonction: '',
    indice: 400,
    matiere_id: 0,
    departement_id: 0,
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [ensRes, matRes, depRes] = await Promise.all([
        enseignantService.getAll(),
        matiereService.getAll(),
        departementService.getAll(),
      ]);
      setEnseignants(ensRes.data);
      setMatieres(matRes.data);
      setDepartements(depRes.data);
    } catch (error) {
      console.error('Erreur lors du chargement:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingId) {
        await enseignantService.update(editingId, formData);
      } else {
        await enseignantService.create(formData);
      }
      await loadData();
      resetForm();
    } catch (error) {
      console.error('Erreur lors de la sauvegarde:', error);
    }
  };

  const handleEdit = (enseignant: Enseignant) => {
    setEditingId(enseignant.id);
    setFormData({
      nom: enseignant.nom,
      prenom: enseignant.prenom,
      telephone: enseignant.telephone,
      email: enseignant.email,
      date_prise_fonction: enseignant.date_prise_fonction,
      indice: enseignant.indice,
      matiere_id: enseignant.matiere_id,
      departement_id: enseignant.departement_id,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet enseignant ?')) {
      try {
        await enseignantService.delete(id);
        await loadData();
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
      }
    }
  };

  const resetForm = () => {
    setFormData({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      date_prise_fonction: '',
      indice: 400,
      matiere_id: 0,
      departement_id: 0,
    });
    setEditingId(null);
    setShowModal(false);
  };

  const printFiche = (enseignant: Enseignant) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Fiche Enseignant - ${enseignant.prenom} ${enseignant.nom}</title>
            <style>
              body { font-family: Arial, sans-serif; padding: 40px; }
              h1 { color: #334e68; border-bottom: 3px solid #d97706; padding-bottom: 10px; }
              .info { margin: 20px 0; }
              .label { font-weight: bold; color: #334e68; }
            </style>
          </head>
          <body>
            <h1>Fiche Signalétique Enseignant</h1>
            <div class="info"><span class="label">Nom:</span> ${enseignant.nom}</div>
            <div class="info"><span class="label">Prénom:</span> ${enseignant.prenom}</div>
            <div class="info"><span class="label">Téléphone:</span> ${enseignant.telephone}</div>
            <div class="info"><span class="label">Email:</span> ${enseignant.email}</div>
            <div class="info"><span class="label">Matière:</span> ${enseignant.matiere_nom}</div>
            <div class="info"><span class="label">Département:</span> ${enseignant.departement_nom}</div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <span className="loading loading-spinner loading-lg text-academic-600"></span>
      </div>
    );
  }

  return (
    <div className="animated-fade-in">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="page-title">Gestion des Enseignants</h1>
          <p className="text-academic-600 text-lg">Corps professoral et matières enseignées</p>
        </div>
        <button onClick={() => setShowModal(true)} className="btn btn-academic">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Nouvel Enseignant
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
                <th className="px-6 py-4">Matière</th>
                <th className="px-6 py-4">Département</th>
                <th className="px-6 py-4">Indice</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {enseignants.map((enseignant) => (
                <tr key={enseignant.id}>
                  <td className="px-6 py-4 font-semibold">{enseignant.nom}</td>
                  <td className="px-6 py-4">{enseignant.prenom}</td>
                  <td className="px-6 py-4 text-academic-600">{enseignant.email}</td>
                  <td className="px-6 py-4">{enseignant.telephone}</td>
                  <td className="px-6 py-4">
                    <span className="badge badge-primary">{enseignant.matiere_nom}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge badge-secondary">{enseignant.departement_nom}</span>
                  </td>
                  <td className="px-6 py-4 font-semibold">{enseignant.indice}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => printFiche(enseignant)} className="btn btn-sm btn-ghost" title="Imprimer fiche">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                        </svg>
                      </button>
                      <button onClick={() => handleEdit(enseignant)} className="btn btn-sm btn-info">
                        Modifier
                      </button>
                      <button onClick={() => handleDelete(enseignant.id)} className="btn btn-sm btn-error">
                        Supprimer
                      </button>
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
              {editingId ? 'Modifier' : 'Nouvel'} Enseignant
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Nom</span>
                  </label>
                  <input
                    type="text"
                    value={formData.nom}
                    onChange={(e) => setFormData({ ...formData, nom: e.target.value })}
                    className="input-elegant"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Prénom</span>
                  </label>
                  <input
                    type="text"
                    value={formData.prenom}
                    onChange={(e) => setFormData({ ...formData, prenom: e.target.value })}
                    className="input-elegant"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Email</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-elegant"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Téléphone</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.telephone}
                    onChange={(e) => setFormData({ ...formData, telephone: e.target.value })}
                    className="input-elegant"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Date de prise de fonction</span>
                  </label>
                  <input
                    type="date"
                    value={formData.date_prise_fonction}
                    onChange={(e) => setFormData({ ...formData, date_prise_fonction: e.target.value })}
                    className="input-elegant"
                    required
                  />
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Indice</span>
                  </label>
                  <input
                    type="number"
                    value={formData.indice}
                    onChange={(e) => setFormData({ ...formData, indice: parseInt(e.target.value) })}
                    className="input-elegant"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Matière</span>
                  </label>
                  <select
                    value={formData.matiere_id}
                    onChange={(e) => setFormData({ ...formData, matiere_id: parseInt(e.target.value) })}
                    className="select select-bordered w-full"
                    required
                  >
                    <option value={0}>Sélectionner une matière</option>
                    {matieres.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.nom}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-control">
                  <label className="label">
                    <span className="label-text font-semibold">Département</span>
                  </label>
                  <select
                    value={formData.departement_id}
                    onChange={(e) => setFormData({ ...formData, departement_id: parseInt(e.target.value) })}
                    className="select select-bordered w-full"
                    required
                  >
                    <option value={0}>Sélectionner un département</option>
                    {departements.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.nom}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="modal-action">
                <button type="button" onClick={resetForm} className="btn">
                  Annuler
                </button>
                <button type="submit" className="btn btn-academic">
                  {editingId ? 'Modifier' : 'Créer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Enseignants;
