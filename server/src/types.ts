export interface Vital {
  id: number
  bpm: number
  systolic: number
  diastolic: number
  notes: string | null
  recorded_at: string
}

export interface VitalStats {
  avgBpm: number | null
  minBpm: number | null
  maxBpm: number | null
  avgSystolic: number | null
  avgDiastolic: number | null
  count: number
}

export interface VitalBody {
  bpm: number
  systolic: number
  diastolic: number
  notes?: string | null
}
