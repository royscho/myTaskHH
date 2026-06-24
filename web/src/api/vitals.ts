import { Vital, VitalBody } from '../types'

const BASE = 'http://localhost:3000/api'

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = (await res.json().catch(() => ({}))) as { error?: string }
    throw new Error(err.error ?? `HTTP ${res.status}`)
  }
  return res.json() as Promise<T>
}

export const getVitals = (params: Record<string, string> = {}) =>
  request<{ data: Vital[]; count: number }>(
    `/vitals?${new URLSearchParams(params)}`,
  )

export const getVital = (id: number) =>
  request<{ data: Vital }>(`/vitals/${id}`)

export const createVital = (data: VitalBody) =>
  request<{ data: Vital }>('/vitals', {
    method: 'POST',
    body: JSON.stringify(data),
  })

export const updateVital = (id: number, data: VitalBody) =>
  request<{ data: Vital }>(`/vitals/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })

export const deleteVital = (id: number) =>
  request<{ message: string }>(`/vitals/${id}`, { method: 'DELETE' })

export const getStats = () =>
  request<{
    data: {
      avgBpm: number | null
      minBpm: number | null
      maxBpm: number | null
      avgSystolic: number | null
      avgDiastolic: number | null
      count: number
    }
  }>('/vitals/stats')
