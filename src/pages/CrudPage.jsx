import { useEffect, useMemo, useState } from 'react'
import DataTable from '../components/DataTable'
import PageHeader from '../components/PageHeader'
import { canAccess, resourcePaths } from '../data/appConfig'
import { apiFetch } from '../services/api'
import { buildPayload, getValue, normalizeList, optionLabel } from '../utils/object'

export default function CrudPage({ module, user }) {
  const [rows, setRows] = useState([])
  const [options, setOptions] = useState({})
  const [form, setForm] = useState({})
  const [editing, setEditing] = useState(null)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')

  const canWrite = canAccess(user.role, module.writeRoles || [])
  const canDelete = canAccess(user.role, module.deleteRoles || module.writeRoles || [])
  const editableFields = useMemo(() => module.fields || [], [module])

  useEffect(() => {
    loadRows()
    loadOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [module])

  async function loadRows() {
    setLoading(true)
    setMessage('')
    try {
      const payload = await apiFetch(module.listPath)
      setRows(normalizeList(payload))
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function loadOptions() {
    const resourceNames = [...new Set(editableFields.filter((field) => field.type === 'selectResource').map((field) => field.resource))]
    const loaded = {}

    await Promise.all(resourceNames.map(async (name) => {
      try {
        loaded[name] = normalizeList(await apiFetch(resourcePaths[name]))
      } catch {
        loaded[name] = []
      }
    }))

    setOptions(loaded)
  }

  function startCreate() {
    setEditing(null)
    setForm({})
    setMessage('')
  }

  function startEdit(row) {
    const next = {}
    editableFields.forEach((field) => {
      if (field.createOnly) return
      next[field.name] = row[field.name] ?? getValue(row, field.name.replace('_id', '.id')) ?? ''
    })
    setEditing(row)
    setForm(next)
    setMessage('')
  }

  function updateForm(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function submit(event) {
    event.preventDefault()
    if (!canWrite) return

    setLoading(true)
    setMessage('')
    try {
      const mode = editing ? 'edit' : 'create'
      const payload = buildPayload(editableFields, form, mode)
      await apiFetch(editing ? module.updatePath(editing.id) : module.createPath, {
        method: editing ? 'PUT' : 'POST',
        body: JSON.stringify(payload),
      })
      setMessage(editing ? 'Mise a jour effectuee' : 'Creation effectuee')
      setEditing(null)
      setForm({})
      await loadRows()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function remove(row) {
    if (!canDelete || !window.confirm('Supprimer cet element ?')) return

    setLoading(true)
    setMessage('')
    try {
      await apiFetch(module.deletePath(row.id), { method: 'DELETE' })
      setMessage('Suppression effectuee')
      await loadRows()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function runRowAction(action, row) {
    setLoading(true)
    setMessage('')
    try {
      await apiFetch(action.path(row), { method: action.method })
      setMessage('Action effectuee')
      await loadRows()
    } catch (error) {
      setMessage(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <PageHeader
        title={module.title}
        description={module.description}
        actions={<button className="secondary-button" type="button" onClick={loadRows}>Actualiser</button>}
      />

      {message ? <div className="notice">{message}</div> : null}

      <section className={canWrite ? 'work-grid' : ''}>
        <div className="content-section no-margin">
          <div className="section-title">
            <h2>Liste</h2>
            <p>{loading ? 'Chargement...' : `${rows.length} element(s)`}</p>
          </div>
          <DataTable
            rows={rows}
            columns={module.columns}
            actions={(row) => (
              <>
                {canWrite ? <button type="button" onClick={() => startEdit(row)}>Modifier</button> : null}
                {canDelete ? <button type="button" className="danger" onClick={() => remove(row)}>Supprimer</button> : null}
                {(module.rowActions || []).filter((action) => canAccess(user.role, action.roles) && (!action.when || action.when(row))).map((action) => (
                  <button type="button" key={action.label} onClick={() => runRowAction(action, row)}>{action.label}</button>
                ))}
              </>
            )}
          />
        </div>

        {canWrite ? (
          <form className="form-panel no-margin" onSubmit={submit}>
            <div className="form-heading">
              <h2>{editing ? 'Modifier' : 'Creer'}</h2>
              {editing ? <button type="button" className="link-button" onClick={startCreate}>Nouveau</button> : null}
            </div>
            {editableFields.filter((field) => editing ? !field.createOnly : !field.editOnly).map((field) => (
              <Field key={field.name} field={field} value={form[field.name]} options={options[field.resource] || []} onChange={updateForm} />
            ))}
            <button type="submit" disabled={loading}>{editing ? 'Enregistrer' : 'Creer'}</button>
          </form>
        ) : null}
      </section>
    </>
  )
}

function Field({ field, value, options, onChange }) {
  if (field.type === 'select') {
    return (
      <label>{field.label}
        <select value={value || ''} required={field.required} onChange={(event) => onChange(field.name, event.target.value)}>
          <option value="">Choisir</option>
          {field.options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
    )
  }

  if (field.type === 'selectResource') {
    return (
      <label>{field.label}
        <select value={value || ''} required={field.required} onChange={(event) => onChange(field.name, event.target.value)}>
          <option value="">Choisir</option>
          {options.map((item) => <option key={item.id} value={item.id}>{optionLabel(item)}</option>)}
        </select>
      </label>
    )
  }

  if (field.type === 'textarea') {
    return (
      <label>{field.label}
        <textarea value={value || ''} required={field.required} onChange={(event) => onChange(field.name, event.target.value)} />
      </label>
    )
  }

  if (field.type === 'checkbox') {
    return (
      <label className="checkbox-label">
        <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(field.name, event.target.checked)} />
        {field.label}
      </label>
    )
  }

  return (
    <label>{field.label}
      <input
        type={field.type || 'text'}
        value={value || ''}
        required={field.required}
        step={field.type === 'number' ? '0.01' : undefined}
        onChange={(event) => onChange(field.name, event.target.value)}
      />
    </label>
  )
}

