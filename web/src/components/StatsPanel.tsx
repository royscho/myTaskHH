import { LocalStats } from '../types'

interface Props {
  stats: LocalStats
}

export function StatsPanel({ stats }: Props) {
  if (!stats.count) return null
  const avg = (stats.totalBpm / stats.count).toFixed(1)
  return (
    <div
      style={{
        background: '#f5f5f5',
        padding: 12,
        borderRadius: 4,
        marginBottom: 12,
      }}
    >
      <strong>Stats</strong> — {stats.count} records | Avg BPM: {avg} | Min:{' '}
      {stats.minBpm} | Max: {stats.maxBpm}
    </div>
  )
}
