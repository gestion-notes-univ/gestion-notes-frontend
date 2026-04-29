export function getValue(object, path) {
  return path.split('.').reduce((value, key) => value?.[key], object)
}

export function normalizeList(payload) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.notifications)) return payload.notifications
  if (Array.isArray(payload?.data)) return payload.data
  return []
}

export function buildPayload(fields, form, mode) {
  return fields.reduce((payload, field) => {
    if (mode === 'create' && field.editOnly) return payload
    if (mode === 'edit' && field.createOnly) return payload

    const value = form[field.name]
    if (value === undefined || value === '') return payload

    if (field.type === 'checkbox') {
      payload[field.name] = Boolean(value)
    } else if (field.type === 'number') {
      payload[field.name] = value === '' ? null : Number(value)
    } else {
      payload[field.name] = value
    }

    return payload
  }, {})
}

export function optionLabel(item) {
  if (!item) return ''
  if (item.numero_etudiant) return `${item.numero_etudiant} - ${item.prenom || ''} ${item.nom || ''}`.trim()
  if (item.code && item.nom) return `${item.code} - ${item.nom}`
  if (item.prenom || item.nom) return `${item.prenom || ''} ${item.nom || ''}`.trim()
  return item.nom || item.titre || item.email || item.id
}
