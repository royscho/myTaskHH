import { Vital } from '../types'
import { VitalItem } from './VitalItem'

interface Props {
  vitals:   Vital[]
  onDelete: (id: number) => void
  onEdit:   (vital: Vital) => void
}

export function VitalsList({ vitals, onDelete, onEdit }: Props) {
  if (!vitals.length) return <p>No records yet.</p>
  return (
    <ul style={{ listStyle: 'none', padding: 0 }}>
      {vitals.map(v => (
        <VitalItem key={v.id} vital={v} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}
