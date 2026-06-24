import { useState, useCallback } from 'react'
import { useVitalsRTK } from '../hooks/useVitalsRTK'
import { VitalsList } from '../components/VitalsList'
import { StatsPanel } from '../components/StatsPanel'
import { Vital } from '../types'

interface Props {
  onAdd: () => void
  onEdit: (vital: Vital) => void
}

export function ListPageRTK({ onAdd, onEdit }: Props) {
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState<'date' | 'bpm'>('date')
  const [order, setOrder] = useState<'asc' | 'desc'>('desc')

  const { data, stats, isLoading, isError, error, remove, refetch } =
    useVitalsRTK({ search, sortBy, order })
  const handleDelete = useCallback((id: number) => void remove(id), [remove])

  if (isLoading) return <p>Loading...</p>
  if (isError)
    return (
      <p style={{ color: 'red' }}>{(error as Error)?.message ?? 'Error'}</p>
    )

  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <h1>
        Heart Vitals{' '}
        <span style={{ fontSize: 12, color: '#888' }}>[RTK Query]</span>
      </h1>
      <div style={{ marginBottom: 12 }}>
        <button onClick={onAdd}>+ Add Vital</button>
        <button onClick={() => void refetch()} style={{ marginLeft: 8 }}>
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
      <VitalsList vitals={data} onDelete={handleDelete} onEdit={onEdit} />
    </div>
  )
}
