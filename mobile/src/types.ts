export interface Vital {
  id: number
  bpm: number
  systolic: number
  diastolic: number
  notes: string | null
  recorded_at: string
  label?: string
}

export interface VitalBody {
  bpm: number
  systolic: number
  diastolic: number
  notes?: string | null
}

export interface LocalStats {
  count: number
  totalBpm: number
  minBpm: number
  maxBpm: number
}
