import { Vital } from '../types'

interface Props {
  vitals: Vital[]
  onDelete: (id: number) => void
  onEdit: (vital: Vital) => void
}

export function VitalsList({ vitals, onDelete, onEdit }: Props) {
  if (!vitals.length) return <p>No records yet.</p>
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {vitals.map(v => (
        <li key={v.id} style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>
          <strong>{v.label}</strong>
          {' | '}{v.systolic}/{v.diastolic} mmHg
          {v.notes && <span style={{ color: '#666' }}> | {v.notes}</span>}
          <button onClick={() => onEdit(v)} style={{ marginLeft: 8 }}>Edit</button>
          <button
            onClick={() => { if (window.confirm('Delete this record?')) onDelete(v.id) }}
            style={{ marginLeft: 4 }}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  )
}
