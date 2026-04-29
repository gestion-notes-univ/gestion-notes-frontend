import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { apiFetch } from '../services/api'
import { normalizeList, optionLabel } from '../utils/object'

export default function ReclamationsPage({ user }) {
  const [rows, setRows] = useState([])
  const [notes, setNotes] = useState([])
  const [form, setForm] = useState({ note_id: '', motif: '' })
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [user.role]) // eslint-disable-line react-hooks/exhaustive-deps

  async function load() {
    try {
      const path = user.role === 'etudiant' ? '/api/reclamations/mes' : '/api/reclamations'
      setRows(normalizeList(await apiFetch(path)))
      if (user.role === 'etudiant') setNotes(normalizeList(await apiFetch('/api/notes')))
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function create(event) {
    event.preventDefault()
    try {
      await apiFetch('/api/reclamations', { method: 'POST', body: JSON.stringify(form) })
      setForm({ note_id: '', motif: '' })
      setMessage('Reclamation envoyee')
      await load()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function traiter(row, statut) {
    try {
      await apiFetch(`/api/reclamations/${row.id}/traiter`, { method: 'PUT', body: JSON.stringify({ statut }) })
      await load()
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <>
      <PageHeader title="Reclamations" description="Suivi et traitement des demandes liees aux notes." />
      {message ? <div className="notice">{message}</div> : null}
      <section className={user.role === 'etudiant' ? 'work-grid' : ''}>
        <div className="content-section no-margin">
          <DataTable
            rows={rows}
            columns={[[ 'etudiant', 'Etudiant' ], [ 'note.ue', 'UE' ], [ 'note.note_finale', 'Note' ], [ 'motif', 'Motif' ], [ 'statut', 'Statut' ], [ 'created_at', 'Date' ]]}
            actions={user.role === 'scolarite' ? (row) => (
              <>
                <button onClick={() => traiter(row, 'en_cours')}>En cours</button>
                <button onClick={() => traiter(row, 'resolue')}>Resolue</button>
                <button className="danger" onClick={() => traiter(row, 'rejetee')}>Rejetee</button>
              </>
            ) : null}
          />
        </div>
        {user.role === 'etudiant' ? (
          <form className="form-panel no-margin" onSubmit={create}>
            <h2>Nouvelle reclamation</h2>
            <label>Note<select value={form.note_id} onChange={(e) => setForm({ ...form, note_id: e.target.value })} required>
              <option value="">Choisir</option>
              {notes.map((note) => <option key={note.id} value={note.id}>{optionLabel({ nom: `${note.ue} - ${note.note_finale ?? '-'}` })}</option>)}
            </select></label>
            <label>Motif<textarea value={form.motif} onChange={(e) => setForm({ ...form, motif: e.target.value })} required /></label>
            <button>Envoyer</button>
          </form>
        ) : null}
      </section>
    </>
  )
}

