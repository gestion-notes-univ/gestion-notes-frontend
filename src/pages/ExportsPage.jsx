import { useEffect, useState } from 'react'
import PageHeader from '../components/PageHeader'
import { apiFetch, downloadFile } from '../services/api'
import { normalizeList, optionLabel } from '../utils/object'

export default function ExportsPage({ user }) {
  const [etudiants, setEtudiants] = useState([])
  const [semestres, setSemestres] = useState([])
  const [releve, setReleve] = useState({ etudiantId: '', semestreId: '' })
  const [semestreId, setSemestreId] = useState('')
  const [message, setMessage] = useState('')

  async function loadOptions() {
    try {
      setSemestres(normalizeList(await apiFetch('/api/semestres')))
      if (user.role === 'scolarite') {
        setEtudiants(normalizeList(await apiFetch('/api/etudiants')))
      }
    } catch (error) {
      setMessage(error.message)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadOptions()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  async function download(type) {
    setMessage('')
    try {
      if (type === 'releve') await downloadFile(`/api/export/releve/${releve.etudiantId}/${releve.semestreId}`, 'releve.pdf')
      if (type === 'pv') await downloadFile(`/api/export/pv/${semestreId}`, 'pv.pdf')
      if (type === 'notes') await downloadFile(`/api/export/notes/${semestreId}/excel`, 'notes.csv')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <>
      <PageHeader title="Exports" description="Telechargement des releves, PV et fichiers de notes." />
      {message ? <div className="notice">{message}</div> : null}
      <section className="module-grid">
        <form className="form-panel" onSubmit={(e) => { e.preventDefault(); download('releve') }}>
          <h2>Releve PDF</h2>
          {user.role === 'scolarite' ? (
            <label>Etudiant<select value={releve.etudiantId} onChange={(e) => setReleve({ ...releve, etudiantId: e.target.value })} required>
              <option value="">Choisir</option>
              {etudiants.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
            </select></label>
          ) : (
            <label>ID etudiant<input value={releve.etudiantId} onChange={(e) => setReleve({ ...releve, etudiantId: e.target.value })} required /></label>
          )}
          <label>Semestre<select value={releve.semestreId} onChange={(e) => setReleve({ ...releve, semestreId: e.target.value })} required>
            <option value="">Choisir</option>
            {semestres.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
          </select></label>
          <button>Telecharger</button>
        </form>

        {user.role === 'scolarite' ? (
          <form className="form-panel" onSubmit={(e) => { e.preventDefault(); download('pv') }}>
            <h2>PV et notes</h2>
            <label>Semestre<select value={semestreId} onChange={(e) => setSemestreId(e.target.value)} required>
              <option value="">Choisir</option>
              {semestres.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
            </select></label>
            <button>Telecharger PV</button>
            <button type="button" className="secondary-button" onClick={() => download('notes')}>Telecharger notes</button>
          </form>
        ) : null}
      </section>
    </>
  )
}



