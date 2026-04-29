import { navigation, canAccess, roleLabel } from '../data/appConfig'

export default function Sidebar({ activePath, user, onLogout }) {
  const links = navigation.filter((item) => canAccess(user.role, item.roles))

  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">GN</span>
        <div>
          <strong>Gestion Notes</strong>
          <small>{roleLabel(user.role)}</small>
        </div>
      </div>

      <div className="user-panel">
        <strong>{user.prenom} {user.nom}</strong>
        <span>{user.email}</span>
      </div>

      <nav className="nav-list" aria-label="Navigation principale">
        {links.map((item) => (
          <a key={item.path} className={activePath === item.path ? 'active' : ''} href={item.path}>
            {item.label}
          </a>
        ))}
      </nav>

      <button className="logout-button" type="button" onClick={onLogout}>Deconnexion</button>
    </aside>
  )
}
