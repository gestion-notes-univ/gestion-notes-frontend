const roles = {
  admin: 'Admin',
  scolarite: 'Scolarite',
  enseignant: 'Enseignant',
  etudiant: 'Etudiant',
}

export function roleLabel(role) {
  return roles[role] || 'Connecte'
}

export function canAccess(userRole, allowedRoles = []) {
  if (!allowedRoles.length) return true
  return allowedRoles.includes(userRole) || allowedRoles.includes('connected')
}

export const navigation = [
  { path: '#/', label: 'Dashboard', roles: ['connected'] },
  { path: '#/utilisateurs', label: 'Utilisateurs', roles: ['admin'] },
  { path: '#/etudiants', label: 'Etudiants', roles: ['scolarite', 'admin'] },
  { path: '#/enseignants', label: 'Enseignants', roles: ['admin', 'connected'] },
  { path: '#/filieres', label: 'Filieres', roles: ['admin', 'connected'] },
  { path: '#/semestres', label: 'Semestres', roles: ['admin', 'connected'] },
  { path: '#/ues', label: 'UEs', roles: ['admin', 'connected'] },
  { path: '#/notes', label: 'Notes', roles: ['enseignant', 'connected'] },
  { path: '#/deliberations', label: 'Deliberations', roles: ['scolarite'] },
  { path: '#/reclamations', label: 'Reclamations', roles: ['etudiant', 'scolarite'] },
  { path: '#/notifications', label: 'Notifications', roles: ['connected'] },
  { path: '#/exports', label: 'Exports', roles: ['connected'] },
]

export const modules = {
  utilisateurs: {
    title: 'Utilisateurs',
    description: 'Comptes, roles et activation.',
    roles: ['admin'],
    listPath: '/api/utilisateurs',
    createPath: '/api/utilisateurs',
    updatePath: (id) => `/api/utilisateurs/${id}`,
    deletePath: (id) => `/api/utilisateurs/${id}`,
    writeRoles: ['admin'],
    columns: [
      ['prenom', 'Prenom'], ['nom', 'Nom'], ['email', 'Email'], ['role', 'Role'], ['actif', 'Actif'],
    ],
    fields: [
      { name: 'prenom', label: 'Prenom', required: true },
      { name: 'nom', label: 'Nom', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Mot de passe', type: 'password', createOnly: true, required: true },
      { name: 'role', label: 'Role', type: 'select', required: true, options: [
        ['admin', 'Admin'], ['scolarite', 'Scolarite'], ['enseignant', 'Enseignant'], ['etudiant', 'Etudiant'],
      ] },
      { name: 'actif', label: 'Actif', type: 'checkbox', editOnly: true },
    ],
  },
  etudiants: {
    title: 'Etudiants',
    description: 'Dossiers etudiants rattaches aux filieres.',
    roles: ['scolarite', 'admin', 'connected'],
    listPath: '/api/etudiants',
    createPath: '/api/etudiants',
    updatePath: (id) => `/api/etudiants/${id}`,
    deletePath: (id) => `/api/etudiants/${id}`,
    writeRoles: ['scolarite'],
    deleteRoles: ['admin'],
    columns: [
      ['numero_etudiant', 'Numero'], ['prenom', 'Prenom'], ['nom', 'Nom'], ['email', 'Email'], ['filiere.code', 'Filiere'], ['annee_inscription', 'Annee'],
    ],
    fields: [
      { name: 'prenom', label: 'Prenom', required: true },
      { name: 'nom', label: 'Nom', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Mot de passe', type: 'password', createOnly: true, required: true },
      { name: 'numero_etudiant', label: 'Numero etudiant', createOnly: true, required: true },
      { name: 'annee_inscription', label: 'Annee inscription', type: 'number', required: true },
      { name: 'filiere_id', label: 'Filiere', type: 'selectResource', resource: 'filieres', required: true },
    ],
  },
  enseignants: {
    title: 'Enseignants',
    description: 'Profils enseignants et specialites.',
    roles: ['admin', 'connected'],
    listPath: '/api/enseignants',
    createPath: '/api/enseignants',
    updatePath: (id) => `/api/enseignants/${id}`,
    deletePath: (id) => `/api/enseignants/${id}`,
    writeRoles: ['admin'],
    columns: [['prenom', 'Prenom'], ['nom', 'Nom'], ['email', 'Email'], ['grade', 'Grade'], ['specialite', 'Specialite']],
    fields: [
      { name: 'prenom', label: 'Prenom', required: true },
      { name: 'nom', label: 'Nom', required: true },
      { name: 'email', label: 'Email', type: 'email', required: true },
      { name: 'password', label: 'Mot de passe', type: 'password', createOnly: true, required: true },
      { name: 'grade', label: 'Grade' },
      { name: 'specialite', label: 'Specialite' },
    ],
  },
  filieres: {
    title: 'Filieres',
    description: 'Parcours et departements.',
    roles: ['admin', 'connected'],
    listPath: '/api/filieres',
    createPath: '/api/filieres',
    updatePath: (id) => `/api/filieres/${id}`,
    deletePath: (id) => `/api/filieres/${id}`,
    writeRoles: ['admin'],
    columns: [['code', 'Code'], ['nom', 'Nom'], ['departement', 'Departement']],
    fields: [
      { name: 'code', label: 'Code', required: true },
      { name: 'nom', label: 'Nom', required: true },
      { name: 'departement', label: 'Departement' },
    ],
  },
  semestres: {
    title: 'Semestres',
    description: 'Semestres par filiere et annee academique.',
    roles: ['admin', 'connected'],
    listPath: '/api/semestres',
    createPath: '/api/semestres',
    updatePath: (id) => `/api/semestres/${id}`,
    deletePath: (id) => `/api/semestres/${id}`,
    writeRoles: ['admin'],
    columns: [['nom', 'Nom'], ['numero', 'Numero'], ['annee_academique', 'Annee'], ['filiere.code', 'Filiere'], ['actif', 'Actif']],
    fields: [
      { name: 'nom', label: 'Nom', required: true },
      { name: 'numero', label: 'Numero', type: 'number', required: true },
      { name: 'annee_academique', label: 'Annee academique', required: true },
      { name: 'filiere_id', label: 'Filiere', type: 'selectResource', resource: 'filieres', required: true },
      { name: 'actif', label: 'Actif', type: 'checkbox' },
    ],
  },
  ues: {
    title: 'Unites d enseignement',
    description: 'Matieres, coefficients, credits et enseignants.',
    roles: ['admin', 'connected'],
    listPath: '/api/ues',
    createPath: '/api/ues',
    updatePath: (id) => `/api/ues/${id}`,
    deletePath: (id) => `/api/ues/${id}`,
    writeRoles: ['admin'],
    columns: [['code', 'Code'], ['nom', 'Nom'], ['coefficient', 'Coef'], ['credits_ects', 'ECTS'], ['semestre.nom', 'Semestre'], ['enseignant.nom', 'Enseignant']],
    fields: [
      { name: 'code', label: 'Code', required: true },
      { name: 'nom', label: 'Nom', required: true },
      { name: 'coefficient', label: 'Coefficient', type: 'number', required: true },
      { name: 'credits_ects', label: 'Credits ECTS', type: 'number', required: true },
      { name: 'note_minimum', label: 'Note minimum', type: 'number' },
      { name: 'semestre_id', label: 'Semestre', type: 'selectResource', resource: 'semestres', required: true },
      { name: 'enseignant_id', label: 'Enseignant', type: 'selectResource', resource: 'enseignants' },
    ],
  },
  notes: {
    title: 'Notes',
    description: 'Saisie, modification et validation.',
    roles: ['enseignant', 'connected'],
    listPath: '/api/notes',
    createPath: '/api/notes',
    updatePath: (id) => `/api/notes/${id}`,
    deletePath: (id) => `/api/notes/${id}`,
    writeRoles: ['enseignant'],
    columns: [['etudiant', 'Etudiant'], ['numero_etudiant', 'Numero'], ['code_ue', 'UE'], ['note_cc', 'CC'], ['note_examen', 'Examen'], ['note_finale', 'Finale'], ['validee', 'Validee']],
    fields: [
      { name: 'etudiant_id', label: 'Etudiant', type: 'selectResource', resource: 'etudiants', createOnly: true, required: true },
      { name: 'ue_id', label: 'UE', type: 'selectResource', resource: 'ues', createOnly: true, required: true },
      { name: 'note_cc', label: 'Note CC', type: 'number' },
      { name: 'note_examen', label: 'Note examen', type: 'number' },
      { name: 'commentaire', label: 'Commentaire', type: 'textarea' },
    ],
    rowActions: [{ label: 'Valider', method: 'PUT', path: (row) => `/api/notes/${row.id}/valider`, roles: ['enseignant'], when: (row) => !row.validee }],
  },
}

export const resourcePaths = {
  filieres: '/api/filieres',
  semestres: '/api/semestres',
  enseignants: '/api/enseignants',
  etudiants: '/api/etudiants',
  ues: '/api/ues',
  utilisateurs: '/api/utilisateurs',
  notes: '/api/notes',
}
