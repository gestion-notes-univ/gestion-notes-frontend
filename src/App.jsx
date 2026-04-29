import { useEffect, useMemo, useState } from 'react'
import './App.css'
import AppLayout from './layouts/AppLayout'
import CrudPage from './pages/CrudPage'
import DashboardPage from './pages/DashboardPage'
import DeliberationsPage from './pages/DeliberationsPage'
import ExportsPage from './pages/ExportsPage'
import ForbiddenPage from './pages/ForbiddenPage'
import LoginPage from './pages/LoginPage'
import NotFoundPage from './pages/NotFoundPage'
import NotificationsPage from './pages/NotificationsPage'
import ReclamationsPage from './pages/ReclamationsPage'
import { canAccess, modules } from './data/appConfig'
import { apiFetch, clearSession, getStoredUser } from './services/api'

function getHashPath() {
  return window.location.hash || '#/'
}

function App() {
  const [activePath, setActivePath] = useState(getHashPath())
  const [user, setUser] = useState(getStoredUser())
  const [checking, setChecking] = useState(Boolean(localStorage.getItem('token')))

  useEffect(() => {
    async function refreshUser() {
      if (!localStorage.getItem('token')) {
        setChecking(false)
        return
      }

      try {
        const me = await apiFetch('/api/auth/me')
        localStorage.setItem('user', JSON.stringify(me))
        setUser(me)
      } catch {
        clearSession()
        setUser(null)
      } finally {
        setChecking(false)
      }
    }

    refreshUser()
  }, [])

  useEffect(() => {
    function handleHashChange() {
      setActivePath(getHashPath())
    }

    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function logout() {
    clearSession()
    setUser(null)
    window.location.hash = '#/'
  }

  const page = useMemo(() => {
    if (!user) return null

    const key = activePath.replace('#/', '')
    if (activePath === '#/' || key === '') return <DashboardPage user={user} />
    if (key === 'notifications') return <NotificationsPage user={user} />
    if (key === 'reclamations') {
      return canAccess(user.role, ['etudiant', 'scolarite']) ? <ReclamationsPage user={user} /> : <ForbiddenPage />
    }
    if (key === 'deliberations') {
      return user.role === 'scolarite' ? <DeliberationsPage user={user} /> : <ForbiddenPage />
    }
    if (key === 'exports') return <ExportsPage user={user} />
    if (modules[key]) {
      return canAccess(user.role, modules[key].roles) ? <CrudPage module={modules[key]} user={user} /> : <ForbiddenPage />
    }
    return <NotFoundPage />
  }, [activePath, user])

  if (checking) {
    return <main className="auth-screen"><div className="auth-card"><h1>Chargement</h1></div></main>
  }

  if (!user) {
    return <LoginPage onLogin={setUser} />
  }

  return (
    <AppLayout activePath={activePath} user={user} onLogout={logout}>
      {page}
    </AppLayout>
  )
}

export default App
