import { useState, useEffect } from 'react';
import { collegeService, departementService, matiereService } from '../services/api';
import type { College, Departement, Matiere } from '../types';

const Colleges = () => {
  const [colleges, setColleges] = useState<College[]>([]);
  const [departements, setDepartements] = useState<Departement[]>([]);
  const [matieres, setMatieres] = useState<Matiere[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [colRes, depRes, matRes] = await Promise.all([
        collegeService.getAll(),
        departementService.getAll(),
        matiereService.getAll(),
      ]);
      setColleges(colRes.data);
      setDepartements(depRes.data);
      setMatieres(matRes.data);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex items-center justify-center h-96"><span className="loading loading-spinner loading-lg text-academic-600"></span></div>;

  return (
    <div className="animated-fade-in">
      <div className="mb-8">
        <h1 className="page-title">Structure Académique</h1>
        <p className="text-academic-600 text-lg">Organisation des collèges, départements et matières</p>
      </div>

      {/* Collèges */}
      <div className="mb-8">
        <h2 className="section-title">Collèges</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {colleges.map((college) => (
            <div key={college.id} className="bg-white rounded-xl shadow-lg p-6 card-hover border-l-4 border-academic-500">
              <h3 className="text-xl font-display font-bold text-academic-800 mb-2">{college.nom}</h3>
              <a href={college.site_internet} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
                Site web
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Départements */}
      <div className="mb-8">
        <h2 className="section-title">Départements</h2>
        <div className="bg-white rounded-2xl shadow-academic overflow-hidden">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="px-6 py-4">Nom</th>
                <th className="px-6 py-4">Collège</th>
                <th className="px-6 py-4">Responsable</th>
              </tr>
            </thead>
            <tbody>
              {departements.map((dept) => (
                <tr key={dept.id}>
                  <td className="px-6 py-4 font-semibold">{dept.nom}</td>
                  <td className="px-6 py-4">
                    <span className="badge badge-primary">{dept.college_nom}</span>
                  </td>
                  <td className="px-6 py-4">
                    {dept.responsable_nom ? (
                      <span className="text-academic-700">{dept.responsable_prenom} {dept.responsable_nom}</span>
                    ) : (
                      <span className="text-gray-400 italic">Non assigné</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Matières */}
      <div>
        <h2 className="section-title">Matières</h2>
        <div className="bg-white rounded-2xl shadow-academic overflow-hidden">
          <table className="table-modern">
            <thead>
              <tr>
                <th className="px-6 py-4">Nom</th>
                <th className="px-6 py-4">Salle</th>
                <th className="px-6 py-4">Capacité</th>
                <th className="px-6 py-4">Département</th>
              </tr>
            </thead>
            <tbody>
              {matieres.map((matiere) => (
                <tr key={matiere.id}>
                  <td className="px-6 py-4 font-semibold">{matiere.nom}</td>
                  <td className="px-6 py-4">
                    <span className="badge badge-ghost">{matiere.salle}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 mr-1 text-academic-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                      {matiere.nombre_places} places
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="badge badge-secondary">{matiere.departement_nom}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Colleges;
