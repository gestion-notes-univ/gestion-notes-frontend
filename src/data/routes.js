export const roles = [
  { id: 'public', label: 'Public' },
  { id: 'all', label: 'Connecte' },
  { id: 'admin', label: 'Admin' },
  { id: 'scolarite', label: 'Scolarite' },
  { id: 'enseignant', label: 'Enseignant' },
  { id: 'etudiant', label: 'Etudiant' },
]

export const navigation = [
  { path: '#/', label: 'Dashboard', roles: ['all', 'admin', 'scolarite', 'enseignant', 'etudiant'] },
  { path: '#/auth', label: 'Auth', roles: ['public', 'all', 'admin', 'scolarite', 'enseignant', 'etudiant'] },
  { path: '#/utilisateurs', label: 'Utilisateurs', roles: ['admin'] },
  { path: '#/etudiants', label: 'Etudiants', roles: ['all', 'scolarite', 'admin'] },
  { path: '#/enseignants', label: 'Enseignants', roles: ['all', 'admin'] },
  { path: '#/filieres', label: 'Filieres', roles: ['all', 'admin'] },
  { path: '#/semestres', label: 'Semestres', roles: ['all', 'admin'] },
  { path: '#/ues', label: 'UEs', roles: ['all', 'admin'] },
  { path: '#/notes', label: 'Notes', roles: ['all', 'enseignant'] },
  { path: '#/deliberations', label: 'Deliberations', roles: ['scolarite'] },
  { path: '#/reclamations', label: 'Reclamations', roles: ['etudiant', 'scolarite'] },
  { path: '#/notifications', label: 'Notifications', roles: ['all', 'scolarite'] },
  { path: '#/exports', label: 'Exports', roles: ['all', 'scolarite'] },
]

export const routeGroups = {
  auth: {
    title: 'Authentification',
    description: 'Connexion, inscription et profil utilisateur.',
    endpoints: [
      { method: 'POST', path: '/api/auth/login', role: 'Public' },
      { method: 'POST', path: '/api/auth/register', role: 'Public' },
      { method: 'GET', path: '/api/auth/me', role: 'Connecte' },
    ],
  },
  utilisateurs: {
    title: 'Utilisateurs',
    description: 'Administration des comptes et roles.',
    endpoints: [
      { method: 'GET', path: '/api/utilisateurs', role: 'Admin' },
      { method: 'GET', path: '/api/utilisateurs/{id}', role: 'Admin' },
      { method: 'POST', path: '/api/utilisateurs', role: 'Admin' },
      { method: 'PUT', path: '/api/utilisateurs/{id}', role: 'Admin' },
      { method: 'DELETE', path: '/api/utilisateurs/{id}', role: 'Admin' },
    ],
  },
  etudiants: {
    title: 'Etudiants',
    description: 'Consultation et gestion des dossiers etudiants.',
    endpoints: [
      { method: 'GET', path: '/api/etudiants', role: 'Scolarite' },
      { method: 'GET', path: '/api/etudiants/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/etudiants', role: 'Scolarite' },
      { method: 'PUT', path: '/api/etudiants/{id}', role: 'Scolarite' },
      { method: 'DELETE', path: '/api/etudiants/{id}', role: 'Admin' },
    ],
  },
  enseignants: {
    title: 'Enseignants',
    description: 'Liste et administration des enseignants.',
    endpoints: [
      { method: 'GET', path: '/api/enseignants', role: 'Connecte' },
      { method: 'GET', path: '/api/enseignants/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/enseignants', role: 'Admin' },
      { method: 'PUT', path: '/api/enseignants/{id}', role: 'Admin' },
      { method: 'DELETE', path: '/api/enseignants/{id}', role: 'Admin' },
    ],
  },
  filieres: {
    title: 'Filieres',
    description: 'Parcours, niveaux et rattachements pedagogiques.',
    endpoints: [
      { method: 'GET', path: '/api/filieres', role: 'Connecte' },
      { method: 'GET', path: '/api/filieres/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/filieres', role: 'Admin' },
      { method: 'PUT', path: '/api/filieres/{id}', role: 'Admin' },
      { method: 'DELETE', path: '/api/filieres/{id}', role: 'Admin' },
    ],
  },
  semestres: {
    title: 'Semestres',
    description: 'Periodes et organisation des filieres.',
    endpoints: [
      { method: 'GET', path: '/api/semestres', role: 'Connecte' },
      { method: 'GET', path: '/api/semestres/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/semestres', role: 'Admin' },
      { method: 'PUT', path: '/api/semestres/{id}', role: 'Admin' },
      { method: 'DELETE', path: '/api/semestres/{id}', role: 'Admin' },
    ],
  },
  ues: {
    title: 'Unites d enseignement',
    description: 'Matieres, coefficients et enseignants associes.',
    endpoints: [
      { method: 'GET', path: '/api/ues', role: 'Connecte' },
      { method: 'GET', path: '/api/ues/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/ues', role: 'Admin' },
      { method: 'PUT', path: '/api/ues/{id}', role: 'Admin' },
      { method: 'DELETE', path: '/api/ues/{id}', role: 'Admin' },
    ],
  },
  notes: {
    title: 'Notes',
    description: 'Saisie, consultation et validation des notes.',
    endpoints: [
      { method: 'GET', path: '/api/notes', role: 'Connecte' },
      { method: 'GET', path: '/api/notes/etudiant/{id}', role: 'Connecte' },
      { method: 'GET', path: '/api/notes/ue/{id}', role: 'Connecte' },
      { method: 'POST', path: '/api/notes', role: 'Enseignant' },
      { method: 'PUT', path: '/api/notes/{id}', role: 'Enseignant' },
      { method: 'PUT', path: '/api/notes/{id}/valider', role: 'Enseignant' },
      { method: 'DELETE', path: '/api/notes/{id}', role: 'Enseignant' },
    ],
  },
  deliberations: {
    title: 'Deliberations',
    description: 'Calcul et suivi des decisions de deliberation.',
    endpoints: [
      { method: 'GET', path: '/api/deliberations', role: 'Scolarite' },
      { method: 'GET', path: '/api/deliberations/etudiant/{id}', role: 'Scolarite' },
      { method: 'POST', path: '/api/deliberations/calculer', role: 'Scolarite' },
      { method: 'PUT', path: '/api/deliberations/{id}', role: 'Scolarite' },
    ],
  },
  reclamations: {
    title: 'Reclamations',
    description: 'Demandes et traitement des reclamations.',
    endpoints: [
      { method: 'GET', path: '/api/reclamations', role: 'Scolarite' },
      { method: 'GET', path: '/api/reclamations/mes', role: 'Etudiant' },
      { method: 'POST', path: '/api/reclamations', role: 'Etudiant' },
      { method: 'PUT', path: '/api/reclamations/{id}/traiter', role: 'Scolarite' },
    ],
  },
  notifications: {
    title: 'Notifications',
    description: 'Boite de notifications et envoi par la scolarite.',
    endpoints: [
      { method: 'GET', path: '/api/notifications', role: 'Connecte' },
      { method: 'PUT', path: '/api/notifications/{id}/lire', role: 'Connecte' },
      { method: 'PUT', path: '/api/notifications/lire-toutes', role: 'Connecte' },
      { method: 'POST', path: '/api/notifications/envoyer', role: 'Scolarite' },
      { method: 'DELETE', path: '/api/notifications/{id}', role: 'Connecte' },
    ],
  },
  exports: {
    title: 'Exports',
    description: 'Generation des releves, PV et fichiers de notes.',
    endpoints: [
      { method: 'GET', path: '/api/export/releve/{etudiantId}/{semestreId}', role: 'Connecte' },
      { method: 'GET', path: '/api/export/pv/{semestreId}', role: 'Scolarite' },
      { method: 'GET', path: '/api/export/notes/{semestreId}/excel', role: 'Scolarite' },
    ],
  },
}
