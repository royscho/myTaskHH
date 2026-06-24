import { useMemo, useCallback, useState } from 'react'
import { useVitals } from '../hooks/useVitals'
import {
  filterByNotes,
  sortVitals,
  formatVitals,
  computeStats,
} from '../utils/vitalsOps'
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
  const [order, setOrder] = useState<'asc' | 'desc'>('desc')

  const stats = useMemo(() => computeStats(data), [data])
  const handleDelete = useCallback((id: number) => void remove(id), [remove])
  const filtered = useMemo(
    () => (search ? filterByNotes(data, search) : data),
    [data, search],
  )
  const sorted = useMemo(
    () => sortVitals(filtered, sortBy, order),
    [filtered, sortBy, order],
  )
  const formatted = useMemo(() => formatVitals(sorted), [sorted])

  if (loading) return <p>Loading...</p>
  if (error)
    return (
      <div>
        <p style={{ color: 'red' }}>{error}</p>
        <button onClick={() => void fetchAll()}>Retry</button>
      </div>
    )

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <h1>Heart Vitals</h1>
      <div style={{ marginBottom: 12 }}>
        <button onClick={onAdd}>+ Add Vital</button>
        <button onClick={() => void fetchAll()} style={{ marginLeft: 8 }}>
          Refresh
        </button>
      </div>
      <div style={{ marginBottom: 12 }}>
        <input
          placeholder="Search notes..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as 'date' | 'bpm')}
        >
          <option value="date">Sort by date</option>
          <option value="bpm">Sort by BPM</option>
        </select>
        <select
          value={order}
          onChange={e => setOrder(e.target.value as 'asc' | 'desc')}
          style={{ marginLeft: 4 }}
        >
          <option value="desc">Desc</option>
          <option value="asc">Asc</option>
        </select>
      </div>
      <StatsPanel stats={stats} />
      <VitalsList vitals={formatted} onDelete={handleDelete} onEdit={onEdit} />
    </div>
  )
}
