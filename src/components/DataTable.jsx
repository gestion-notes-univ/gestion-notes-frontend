import { getValue } from '../utils/object'

export default function DataTable({ rows, columns, actions, emptyText = 'Aucune donnee' }) {
  if (!rows.length) {
    return <div className="empty-state">{emptyText}</div>
  }

  return (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            {columns.map(([key, label]) => <th key={key}>{label}</th>)}
            {actions ? <th>Actions</th> : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id || JSON.stringify(row)}>
              {columns.map(([key]) => <td key={key}>{formatValue(getValue(row, key))}</td>)}
              {actions ? <td className="row-actions">{actions(row)}</td> : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function formatValue(value) {
  if (value === true) return 'Oui'
  if (value === false) return 'Non'
  if (value === null || value === undefined || value === '') return '-'
  if (typeof value === 'object') return value.nom || value.code || value.id || '-'
  return String(value)
}
