import axios from 'axios';
import type {
  College,
  Departement,
  Matiere,
  Enseignant,
  Etudiant,
  Note,
  Stats,
  DashboardStats
} from '../types';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Collèges
export const collegeService = {
  getAll: () => api.get<College[]>('/colleges'),
  create: (data: Omit<College, 'id'>) => api.post<College>('/colleges', data),
};

// Départements
export const departementService = {
  getAll: () => api.get<Departement[]>('/departements'),
  create: (data: Omit<Departement, 'id'>) => api.post<Departement>('/departements', data),
};

// Matières
export const matiereService = {
  getAll: () => api.get<Matiere[]>('/matieres'),
  create: (data: Omit<Matiere, 'id'>) => api.post<Matiere>('/matieres', data),
};

// Enseignants
export const enseignantService = {
  getAll: () => api.get<Enseignant[]>('/enseignants'),
  getById: (id: number) => api.get<Enseignant>(`/enseignants/${id}`),
  create: (data: Omit<Enseignant, 'id'>) => api.post<Enseignant>('/enseignants', data),
  update: (id: number, data: Omit<Enseignant, 'id'>) => api.put<Enseignant>(`/enseignants/${id}`, data),
  delete: (id: number) => api.delete(`/enseignants/${id}`),
};

// Étudiants
export const etudiantService = {
  getAll: () => api.get<Etudiant[]>('/etudiants'),
  getById: (id: number) => api.get<Etudiant>(`/etudiants/${id}`),
  create: (data: Omit<Etudiant, 'id'>) => api.post<Etudiant>('/etudiants', data),
  update: (id: number, data: Omit<Etudiant, 'id'>) => api.put<Etudiant>(`/etudiants/${id}`, data),
  delete: (id: number) => api.delete(`/etudiants/${id}`),
};

// Notes
export const noteService = {
  getAll: () => api.get<Note[]>('/notes'),
  getByEtudiant: (etudiantId: number) => api.get<Note[]>(`/etudiants/${etudiantId}/notes`),
  create: (data: Omit<Note, 'id'>) => api.post<Note>('/notes', data),
  delete: (id: number) => api.delete(`/notes/${id}`),
};

// Statistiques
export const statsService = {
  getDashboard: () => api.get<DashboardStats>('/stats/dashboard'),
  getMoyenneMatiere: (matiereId: number) => api.get<Stats>(`/stats/matiere/${matiereId}/moyenne`),
  getMoyenneDepartement: (departementId: number) => api.get<Stats>(`/stats/departement/${departementId}/moyenne`),
  getMoyenneEtudiant: (etudiantId: number) => api.get<Stats>(`/stats/etudiant/${etudiantId}/moyenne`),
  getMatieresNonNotees: (etudiantId: number) => api.get<Matiere[]>(`/stats/etudiant/${etudiantId}/matieres-non-notees`),
};

export default api;
