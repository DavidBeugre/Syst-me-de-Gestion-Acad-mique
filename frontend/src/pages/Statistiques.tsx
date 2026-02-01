import { useState, useEffect } from 'react';
import { statsService, etudiantService, matiereService, departementService } from '../services/api';
import type { Etudiant, Matiere, Departement, Stats } from '../types';

const Statistiques = () => {
  const [etudiants, setEtudiants] = useState<Etudiant[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [departements, setDepartements] = useState<Departement[]>([]);
  const [selectedEtudiant, setSelectedEtudiant] = useState(0);
  const [selectedMatiere, setSelectedMatiere] = useState(0);
  const [selectedDepartement, setSelectedDepartement] = useState(0);
  const [moyenneEtudiant, setMoyenneEtudiant] = useState<Stats | null>(null);
  const [moyenneMatiere, setMoyenneMatiere] = useState<Stats | null>(null);
  const [moyenneDepartement, setMoyenneDepartement] = useState<Stats | null>(null);
  const [matieresNonNotees, setMatieresNonNotees] = useState<Matiere[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [etudRes, matRes, depRes] = await Promise.all([
        etudiantService.getAll(),
        matiereService.getAll(),
        departementService.getAll(),
      ]);
      setEtudiants(etudRes.data);
      setMatieres(matRes.data);
      setDepartements(depRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadMoyenneEtudiant = async (id: number) => {
    if (id === 0) {
      setMoyenneEtudiant(null);
      setMatieresNonNotees([]);
      return;
    }
    try {
      const [moyRes, matNonNotRes] = await Promise.all([
        statsService.getMoyenneEtudiant(id),
        statsService.getMatieresNonNotees(id),
      ]);
      setMoyenneEtudiant(moyRes.data);
      setMatieresNonNotees(matNonNotRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadMoyenneMatiere = async (id: number) => {
    if (id === 0) {
      setMoyenneMatiere(null);
      return;
    }
    try {
      const res = await statsService.getMoyenneMatiere(id);
      setMoyenneMatiere(res.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const loadMoyenneDepartement = async (id: number) => {
    if (id === 0) {
      setMoyenneDepartement(null);
      return;
    }
    try {
      const res = await statsService.getMoyenneDepartement(id);
      setMoyenneDepartement(res.data);
    } catch (error) {
      console.error('Erreur:', error);
    }
  };

  const getMoyenneColor = (moyenne: number) => {
    if (moyenne >= 16) return 'text-green-600';
    if (moyenne >= 14) return 'text-blue-600';
    if (moyenne >= 10) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="animated-fade-in">
      <div className="mb-8">
        <h1 className="page-title">Statistiques et Moyennes</h1>
        <p className="text-academic-600 text-lg">Analyses et performances académiques</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Moyenne par Étudiant */}
        <div className="bg-white rounded-2xl shadow-academic p-6">
          <h2 className="text-xl font-display font-bold text-academic-800 mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            Moyenne par Étudiant
          </h2>
          <select
            value={selectedEtudiant}
            onChange={(e) => {
              const id = parseInt(e.target.value);
              setSelectedEtudiant(id);
              loadMoyenneEtudiant(id);
            }}
            className="select select-bordered w-full mb-4"
          >
            <option value={0}>Sélectionner un étudiant</option>
            {etudiants.map((e) => (
              <option key={e.id} value={e.id}>{e.prenom} {e.nom}</option>
            ))}
          </select>

          {moyenneEtudiant && (
            <div className="space-y-4">
              <div className="bg-academic-50 rounded-lg p-4">
                <p className="text-sm text-academic-600 font-semibold mb-2">Moyenne Générale</p>
                <p className={`text-5xl font-bold ${getMoyenneColor(moyenneEtudiant.moyenne || 0)}`}>
                  {moyenneEtudiant.moyenne ? moyenneEtudiant.moyenne.toFixed(2) : 'N/A'}
                </p>
                <p className="text-sm text-academic-500 mt-2">{moyenneEtudiant.nombre_notes} note(s)</p>
              </div>

              {matieresNonNotees.length > 0 && (
                <div>
                  <h3 className="font-semibold text-academic-700 mb-2">Matières non notées:</h3>
                  <div className="space-y-2">
                    {matieresNonNotees.map((m) => (
                      <div key={m.id} className="bg-orange-50 border-l-4 border-orange-500 p-3 rounded">
                        <p className="font-semibold text-orange-800">{m.nom}</p>
                        <p className="text-sm text-orange-600">{m.departement_nom}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Moyenne par Matière */}
        <div className="bg-white rounded-2xl shadow-academic p-6">
          <h2 className="text-xl font-display font-bold text-academic-800 mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            Moyenne par Matière
          </h2>
          <select
            value={selectedMatiere}
            onChange={(e) => {
              const id = parseInt(e.target.value);
              setSelectedMatiere(id);
              loadMoyenneMatiere(id);
            }}
            className="select select-bordered w-full mb-4"
          >
            <option value={0}>Sélectionner une matière</option>
            {matieres.map((m) => (
              <option key={m.id} value={m.id}>{m.nom}</option>
            ))}
          </select>

          {moyenneMatiere && (
            <div className="bg-academic-50 rounded-lg p-4">
              <p className="text-sm text-academic-600 font-semibold mb-2">Moyenne de la Matière</p>
              <p className={`text-5xl font-bold ${getMoyenneColor(moyenneMatiere.moyenne || 0)}`}>
                {moyenneMatiere.moyenne ? moyenneMatiere.moyenne.toFixed(2) : 'N/A'}
              </p>
              <p className="text-sm text-academic-500 mt-2">{moyenneMatiere.nombre_notes} note(s) enregistrée(s)</p>
            </div>
          )}
        </div>

        {/* Moyenne par Département */}
        <div className="bg-white rounded-2xl shadow-academic p-6">
          <h2 className="text-xl font-display font-bold text-academic-800 mb-4 flex items-center">
            <svg className="w-6 h-6 mr-2 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            Moyenne par Département
          </h2>
          <select
            value={selectedDepartement}
            onChange={(e) => {
              const id = parseInt(e.target.value);
              setSelectedDepartement(id);
              loadMoyenneDepartement(id);
            }}
            className="select select-bordered w-full mb-4"
          >
            <option value={0}>Sélectionner un département</option>
            {departements.map((d) => (
              <option key={d.id} value={d.id}>{d.nom}</option>
            ))}
          </select>

          {moyenneDepartement && (
            <div className="bg-academic-50 rounded-lg p-4">
              <p className="text-sm text-academic-600 font-semibold mb-2">Moyenne du Département</p>
              <p className={`text-5xl font-bold ${getMoyenneColor(moyenneDepartement.moyenne || 0)}`}>
                {moyenneDepartement.moyenne ? moyenneDepartement.moyenne.toFixed(2) : 'N/A'}
              </p>
              <p className="text-sm text-academic-500 mt-2">{moyenneDepartement.nombre_notes} note(s) totale(s)</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Statistiques;
