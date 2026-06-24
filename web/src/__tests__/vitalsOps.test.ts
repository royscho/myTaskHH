import {
  filterByBpm,
  filterByNotes,
  sortVitals,
  findById,
  formatVitals,
  computeStats,
} from '../utils/vitalsOps'
import { Vital } from '../types'

const VITALS: Vital[] = [
  {
    id: 1,
    bpm: 60,
    systolic: 110,
    diastolic: 70,
    notes: 'morning walk',
    recorded_at: '2026-01-01T08:00:00',
  },
  {
    id: 2,
    bpm: 80,
    systolic: 130,
    diastolic: 85,
    notes: null,
    recorded_at: '2026-01-02T08:00:00',
  },
  {
    id: 3,
    bpm: 72,
    systolic: 120,
    diastolic: 80,
    notes: 'after coffee',
    recorded_at: '2026-01-03T08:00:00',
  },
]

describe('filterByBpm', () => {
  it('returns vitals within range', () => {
    expect(filterByBpm(VITALS, 65, 75).map(v => v.id)).toEqual([3])
  })
  it('does not mutate input', () => {
    const original = [...VITALS]
    filterByBpm(VITALS, 60, 80)
    expect(VITALS).toEqual(original)
  })
})

describe('filterByNotes', () => {
  it('matches case-insensitively', () => {
    expect(filterByNotes(VITALS, 'COFFEE').map(v => v.id)).toEqual([3])
  })
  it('skips records with null notes', () => {
    expect(filterByNotes(VITALS, 'null')).toHaveLength(0)
  })
})

describe('sortVitals', () => {
  it('sorts by bpm ascending', () => {
    expect(sortVitals(VITALS, 'bpm', 'asc').map(v => v.bpm)).toEqual([
      60, 72, 80,
    ])
  })
  it('sorts by bpm descending', () => {
    expect(sortVitals(VITALS, 'bpm', 'desc').map(v => v.bpm)).toEqual([
      80, 72, 60,
    ])
  })
  it('does not mutate input', () => {
    const original = VITALS.map(v => v.id)
    sortVitals(VITALS, 'bpm', 'asc')
    expect(VITALS.map(v => v.id)).toEqual(original)
  })
})

describe('findById', () => {
  it('returns matching vital', () => {
    expect(findById(VITALS, 2)?.bpm).toBe(80)
  })
  it('returns undefined for missing id', () => {
    expect(findById(VITALS, 99)).toBeUndefined()
  })
})

describe('formatVitals', () => {
  it('adds label string to each vital', () => {
    const result = formatVitals(VITALS)
    expect(typeof result[0].label).toBe('string')
    expect(result[0].label).toContain('60 BPM')
  })
  it('does not mutate input records', () => {
    formatVitals(VITALS)
    expect(VITALS[0].label).toBeUndefined()
  })
})

describe('computeStats', () => {
  it('computes correct values', () => {
    const stats = computeStats(VITALS)
    expect(stats.count).toBe(3)
    expect(stats.totalBpm).toBe(212)
    expect(stats.minBpm).toBe(60)
    expect(stats.maxBpm).toBe(80)
  })
  it('returns zero state for empty array', () => {
    const stats = computeStats([])
    expect(stats.count).toBe(0)
    expect(stats.minBpm).toBe(Infinity)
  })
})
