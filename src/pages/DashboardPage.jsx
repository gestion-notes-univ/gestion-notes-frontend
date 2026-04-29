import PageHeader from '../components/PageHeader'
import StatCard from '../components/StatCard'
import { modules, navigation, canAccess, roleLabel } from '../data/appConfig'

export default function DashboardPage({ user }) {
  const availableModules = Object.entries(modules).filter(([, module]) => canAccess(user.role, module.roles))

  return (
    <>
      <PageHeader
        title={`Bonjour ${user.prenom}`}
        description={`Interface ${roleLabel(user.role)}. Les modules affiches suivent les permissions du backend.`}
      />

      <section className="stats-grid">
        <StatCard label="Role" value={roleLabel(user.role)} />
        <StatCard label="Modules" value={availableModules.length} />
        <StatCard label="Pages" value={navigation.filter((item) => canAccess(user.role, item.roles)).length} />
      </section>

      <section className="module-grid">
        {availableModules.map(([key, module]) => (
          <a className="module-card" href={`#/${key}`} key={key}>
            <strong>{module.title}</strong>
            <span>{module.description}</span>
            <small>Ouvrir</small>
          </a>
        ))}
      </section>
    </>
  )
}
