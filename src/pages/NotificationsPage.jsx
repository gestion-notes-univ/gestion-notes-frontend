import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { apiFetch } from '../services/api'
import { normalizeList } from '../utils/object'

export default function NotificationsPage({ user }) {
  const [rows, setRows] = useState([])
  const [stats, setStats] = useState({ total: 0, non_lues: 0 })
  const [form, setForm] = useState({ destinataire_id: '', titre: '', message: '', type_notif: 'general' })
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const payload = await apiFetch('/api/notifications')
      setRows(normalizeList(payload))
      setStats({ total: payload.total || 0, non_lues: payload.non_lues || 0 })
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function markAll() {
    await action('/api/notifications/lire-toutes', 'PUT')
  }

  async function action(path, method) {
    try {
      await apiFetch(path, { method })
      await load()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function send(event) {
    event.preventDefault()
    try {
      await apiFetch('/api/notifications/envoyer', { method: 'POST', body: JSON.stringify(form) })
      setForm({ destinataire_id: '', titre: '', message: '', type_notif: 'general' })
      setMessage('Notification envoyee')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <>
      <PageHeader title="Notifications" description={`${stats.total} notification(s), ${stats.non_lues} non lue(s).`} actions={<button className="secondary-button" onClick={markAll}>Tout lire</button>} />
      {message ? <div className="notice">{message}</div> : null}
      <section className={user.role === 'scolarite' ? 'work-grid' : ''}>
        <div className="content-section no-margin">
          <DataTable
            rows={rows}
            columns={[[ 'titre', 'Titre' ], [ 'message', 'Message' ], [ 'type_notif', 'Type' ], [ 'lue', 'Lue' ], [ 'created_at', 'Date' ]]}
            actions={(row) => (
              <>
                {!row.lue ? <button onClick={() => action(`/api/notifications/${row.id}/lire`, 'PUT')}>Lire</button> : null}
                <button className="danger" onClick={() => action(`/api/notifications/${row.id}`, 'DELETE')}>Supprimer</button>
              </>
            )}
          />
        </div>
        {user.role === 'scolarite' ? (
          <form className="form-panel no-margin" onSubmit={send}>
            <h2>Envoyer</h2>
            <label>ID destinataire<input value={form.destinataire_id} onChange={(e) => setForm({ ...form, destinataire_id: e.target.value })} required /></label>
            <label>Titre<input value={form.titre} onChange={(e) => setForm({ ...form, titre: e.target.value })} required /></label>
            <label>Message<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required /></label>
            <label>Type<select value={form.type_notif} onChange={(e) => setForm({ ...form, type_notif: e.target.value })}>
              <option value="general">General</option>
              <option value="publication_notes">Publication notes</option>
              <option value="deliberation">Deliberation</option>
              <option value="reclamation">Reclamation</option>
            </select></label>
            <button>Envoyer</button>
          </form>
        ) : null}
      </section>
    </>
  )
}



