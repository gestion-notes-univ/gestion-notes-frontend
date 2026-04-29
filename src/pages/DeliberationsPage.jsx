import { useEffect, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { apiFetch } from '../services/api'
import { normalizeList, optionLabel } from '../utils/object'

export default function DeliberationsPage() {
  const [rows, setRows] = useState([])
  const [etudiants, setEtudiants] = useState([])
  const [semestres, setSemestres] = useState([])
  const [form, setForm] = useState({ etudiant_id: '', semestre_id: '' })
  const [message, setMessage] = useState('')

  useEffect(() => { load() }, [])

  async function load() {
    try {
      const [delibs, etus, sems] = await Promise.all([
        apiFetch('/api/deliberations'),
        apiFetch('/api/etudiants'),
        apiFetch('/api/semestres'),
      ])
      setRows(normalizeList(delibs))
      setEtudiants(normalizeList(etus))
      setSemestres(normalizeList(sems))
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function calculer(event) {
    event.preventDefault()
    try {
      await apiFetch('/api/deliberations/calculer', { method: 'POST', body: JSON.stringify(form) })
      setForm({ etudiant_id: '', semestre_id: '' })
      setMessage('Deliberation calculee')
      await load()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function decision(row, value) {
    try {
      await apiFetch(`/api/deliberations/${row.id}`, { method: 'PUT', body: JSON.stringify({ decision: value }) })
      await load()
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <>
      <PageHeader title="Deliberations" description="Calcul des moyennes, credits et decisions finales." />
      {message ? <div className="notice">{message}</div> : null}
      <section className="work-grid">
        <div className="content-section no-margin">
          <DataTable
            rows={rows}
            columns={[[ 'etudiant', 'Etudiant' ], [ 'numero_etudiant', 'Numero' ], [ 'semestre', 'Semestre' ], [ 'moyenne_generale', 'Moyenne' ], [ 'credits_valides', 'Credits' ], [ 'decision', 'Decision' ]]}
            actions={(row) => (
              <>
                <button onClick={() => decision(row, 'admis')}>Admis</button>
                <button onClick={() => decision(row, 'rattrapage')}>Rattrapage</button>
                <button className="danger" onClick={() => decision(row, 'ajourne')}>Ajourne</button>
              </>
            )}
          />
        </div>
        <form className="form-panel no-margin" onSubmit={calculer}>
          <h2>Calculer</h2>
          <label>Etudiant<select value={form.etudiant_id} onChange={(e) => setForm({ ...form, etudiant_id: e.target.value })} required>
            <option value="">Choisir</option>
            {etudiants.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
          </select></label>
          <label>Semestre<select value={form.semestre_id} onChange={(e) => setForm({ ...form, semestre_id: e.target.value })} required>
            <option value="">Choisir</option>
            {semestres.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
          </select></label>
          <button>Calculer</button>
        </form>
      </section>
    </>
  )
}



