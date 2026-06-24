import { memo } from 'react'
import { Vital } from '../types'

export interface VitalItemProps {
  vital: Vital
  onEdit: (vital: Vital) => void
  onDelete: (id: number) => void
}

export const VitalItem = memo(function VitalItem({
  vital: v,
  onEdit,
  onDelete,
}: VitalItemProps) {
  return (
    <li style={{ borderBottom: '1px solid #ccc', padding: '8px 0' }}>
      <strong>{v.label}</strong>
      {' | '}
      {v.systolic}/{v.diastolic} mmHg
      {v.notes && <span style={{ color: '#666' }}> | {v.notes}</span>}
      <button onClick={() => onEdit(v)} style={{ marginLeft: 8 }}>
        Edit
      </button>
      <button
        onClick={() => {
          if (window.confirm('Delete this record?')) onDelete(v.id)
        }}
        style={{ marginLeft: 4 }}
      >
        Delete
      </button>
    </li>
  )
})
