import { Vital, LocalStats } from '../types'

export const filterByBpm = (
  vitals: Vital[],
  min: number,
  max: number,
): Vital[] => vitals.filter(v => v.bpm >= min && v.bpm <= max)

export const filterByNotes = (vitals: Vital[], keyword: string): Vital[] =>
  vitals.filter(v => v.notes?.toLowerCase().includes(keyword.toLowerCase()))

export const sortVitals = (
  vitals: Vital[],
  by: 'date' | 'bpm' = 'date',
  order: 'asc' | 'desc' = 'desc',
): Vital[] =>
  [...vitals].sort((a, b) => {
    const val =
      by === 'bpm'
        ? a.bpm - b.bpm
        : new Date(a.recorded_at).getTime() - new Date(b.recorded_at).getTime()
    return order === 'desc' ? -val : val
  })

export const findById = (vitals: Vital[], id: number): Vital | undefined =>
  vitals.find(v => v.id === id)

export const formatVitals = (vitals: Vital[]): Vital[] =>
  vitals.map(v => ({
    ...v,
    label: `${v.bpm} BPM — ${new Date(v.recorded_at).toLocaleDateString()}`,
  }))

export const computeStats = (vitals: Vital[]): LocalStats =>
  vitals.reduce<LocalStats>(
    (acc, v) => ({
      count: acc.count + 1,
      totalBpm: acc.totalBpm + v.bpm,
      minBpm: Math.min(acc.minBpm, v.bpm),
      maxBpm: Math.max(acc.maxBpm, v.bpm),
    }),
    { count: 0, totalBpm: 0, minBpm: Infinity, maxBpm: -Infinity },
  )
