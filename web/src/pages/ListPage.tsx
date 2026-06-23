import { useState } from 'react'
import { useVitals } from '../hooks/useVitals'
import { filterByNotes, sortVitals, formatVitals, computeStats } from '../utils/vitalsOps'
import { VitalsList } from '../components/VitalsList'
import { StatsPanel } from '../components/StatsPanel'
import { Vital } from '../types'

interface Props {
  onAdd: () => void
  onEdit: (vital: Vital) => void
}

export function ListPage({ onAdd, onEdit }: Props) {
  const { data, loading, error, fetchAll, remove } = useVitals()
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'bpm'>('date')
  const [order, setOrder]   = useState<'asc' | 'desc'>('desc')

  if (loading) return <p>Loading...</p>
  if (error)   return <div><p style={{ color: 'red' }}>{error}</p><button onClick={() => void fetchAll()}>Retry</button></div>

  const filtered  = search ? filterByNotes(data, search) : data
  const sorted    = sortVitals(filtered, sortBy, order)
  const formatted = formatVitals(sorted)
  const stats     = computeStats(data)

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <h1>Heart Vitals</h1>
      <div style={{ marginBottom: 12 }}>
        <button onClick={onAdd}>+ Add Vital</button>
        <button onClick={() => void fetchAll()} style={{ marginLeft: 8 }}>Refresh</button>
      </div>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Search notes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <select value={sortBy} onChange={e => setSortBy(e.target.value as 'date' | 'bpm')}>
          <option value="date">Sort by date</option>
          <option value="bpm">Sort by BPM</option>
        </select>
        <select value={order} onChange={e => setOrder(e.target.value as 'asc' | 'desc')} style={{ marginLeft: 4 }}>
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
      <StatsPanel stats={stats} />
      <VitalsList vitals={formatted} onDelete={id => void remove(id)} onEdit={onEdit} />
    </div>
  )
}
