import PageHeader from '../components/PageHeader'
import EndpointList from '../components/EndpointList'

export default function ResourcePage({ group }) {
  return (
    <>
      <PageHeader title={group.title} description={group.description} />

      <section className="content-section">
        <div className="section-title">
          <h2>Routes disponibles</h2>
          <p>Premiere version: la page prepare les actions, les formulaires viendront ensuite.</p>
        </div>
        <EndpointList endpoints={group.endpoints} />
      </section>

      <section className="placeholder-panel">
        <h2>Zone de travail</h2>
        <p>Tu peux brancher ici un tableau, un formulaire de creation, ou un detail selon la route choisie.</p>
      </section>
    </>
  )
}
