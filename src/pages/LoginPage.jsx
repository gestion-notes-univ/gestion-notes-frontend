import { useState } from 'react'
import { apiFetch, clearSession, storeSession } from '../services/api'

export default function LoginPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState({ email: '', password: '', nom: '', prenom: '', role: 'etudiant' })
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    setLoading(true)
    setStatus('')
    clearSession()

    try {
      if (mode === 'register') {
        await apiFetch('/api/auth/register', {
          method: 'POST',
          body: JSON.stringify(form),
        })
      }

      const auth = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email: form.email.trim(), password: form.password }),
      })
      localStorage.setItem('token', auth.token)
      const user = await apiFetch('/api/auth/me')
      storeSession(auth.token, user)
      onLogin(user)
      window.location.hash = '#/'
    } catch (error) {
      setStatus(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="auth-screen">
      <section className="auth-card">
        <div>
          <p className="eyebrow">Gestion Notes</p>
          <h1>{mode === 'login' ? 'Connexion' : 'Creation de compte'}</h1>
          <p>Connecte-toi pour acceder aux interfaces adaptees a ton role.</p>
        </div>

        <form className="auth-form" onSubmit={submit}>
          {mode === 'register' ? (
            <div className="two-cols">
              <label>Prenom<input value={form.prenom} onChange={(e) => update('prenom', e.target.value)} required /></label>
              <label>Nom<input value={form.nom} onChange={(e) => update('nom', e.target.value)} required /></label>
            </div>
          ) : null}

          <label>Email<input type="email" value={form.email} onChange={(e) => update('email', e.target.value)} required /></label>
          <label>Mot de passe<input type="password" value={form.password} onChange={(e) => update('password', e.target.value)} required /></label>

          {mode === 'register' ? (
            <label>Role
              <select value={form.role} onChange={(e) => update('role', e.target.value)}>
                <option value="etudiant">Etudiant</option>
                <option value="enseignant">Enseignant</option>
                <option value="scolarite">Scolarite</option>
                <option value="admin">Admin</option>
              </select>
            </label>
          ) : null}

          <button type="submit" disabled={loading}>{loading ? 'Veuillez patienter...' : mode === 'login' ? 'Se connecter' : 'Creer et se connecter'}</button>
          {status ? <p className="form-error">{status}</p> : null}
        </form>

        <button className="link-button" type="button" onClick={() => setMode(mode === 'login' ? 'register' : 'login')}>
          {mode === 'login' ? 'Creer un compte' : 'J ai deja un compte'}
        </button>
      </section>
    </main>
  )
}

