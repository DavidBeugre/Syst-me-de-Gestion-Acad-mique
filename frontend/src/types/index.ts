export interface College {
  id: number;
  nom: string;
  site_internet: string;
  created_at?: string;
}

export interface Departement {
  id: number;
  nom: string;
  college_id: number;
  responsable_id?: number;
  college_nom?: string;
  responsable_nom?: string;
  responsable_prenom?: string;
  created_at?: string;
}

export interface Matiere {
  id: number;
  nom: string;
  salle: string;
  nombre_places: number;
  departement_id: number;
  departement_nom?: string;
  created_at?: string;
}

export interface Enseignant {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  date_prise_fonction: string;
  indice: number;
  matiere_id: number;
  departement_id: number;
  matiere_nom?: string;
  departement_nom?: string;
  created_at?: string;
}

export interface Etudiant {
  id: number;
  nom: string;
  prenom: string;
  telephone: string;
  email: string;
  annee_entree: number;
  college_id: number;
  college_nom?: string;
  created_at?: string;
}

export interface Note {
  id: number;
  etudiant_id: number;
  matiere_id: number;
  note: number;
  date_evaluation: string;
  etudiant_nom?: string;
  etudiant_prenom?: string;
  matiere_nom?: string;
  departement_id?: number;
  created_at?: string;
}

export interface Stats {
  moyenne?: number;
  nombre_notes?: number;
}

export interface DashboardStats {
  total_colleges: number;
  total_departements: number;
  total_enseignants: number;
  total_etudiants: number;
  total_matieres: number;
  moyenne_generale: number;
}
