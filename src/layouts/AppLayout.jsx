import Sidebar from '../components/Sidebar'

export default function AppLayout({ children, activePath, user, onLogout }) {
  return (
    <div className="app-shell">
      <Sidebar activePath={activePath} user={user} onLogout={onLogout} />
      <main className="main-panel">{children}</main>
    </div>
  )
}
