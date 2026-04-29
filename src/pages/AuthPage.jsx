import { useState } from 'react'
import PageHeader from '../components/PageHeader'
import EndpointList from '../components/EndpointList'
import { apiFetch } from '../services/api'

export default function AuthPage({ group }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleLogin(event) {
    event.preventDefault()
    setMessage('Connexion en cours...')

    try {
      const data = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      })

      if (data.token) {
        localStorage.setItem('token', data.token)
      }

      setMessage('Connecte avec succes')
    } catch (error) {
      setMessage(error.message)
    }
  }

  return (
    <>
      <PageHeader title={group.title} description={group.description} />

      <section className="split-grid">
        <form className="form-panel" onSubmit={handleLogin}>
          <h2>Connexion</h2>
          <label>
            Email
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" placeholder="admin@email.com" />
          </label>
          <label>
            Mot de passe
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" placeholder="********" />
          </label>
          <button type="submit">Se connecter</button>
          {message ? <p className="form-message">{message}</p> : null}
        </form>

        <div className="content-section compact">
          <h2>Routes auth</h2>
          <EndpointList endpoints={group.endpoints} />
        </div>
      </section>
    </>
  )
}
