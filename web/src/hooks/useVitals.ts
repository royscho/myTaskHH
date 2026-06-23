import { useState, useEffect } from 'react'
import { getVitals, createVital, updateVital, deleteVital } from '../api/vitals'
import { Vital, VitalBody } from '../types'

interface UseVitalsResult {
  data: Vital[]
  loading: boolean
  error: string | null
  fetchAll: () => Promise<void>
  create: (body: VitalBody) => Promise<void>
  update: (id: number, body: VitalBody) => Promise<void>
  remove: (id: number) => Promise<void>
}

export function useVitals(): UseVitalsResult {
  const [data, setData]       = useState<Vital[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState<string | null>(null)

  const fetchAll = async (): Promise<void> => {
    setLoading(true)
    setError(null)
    try {
      const res = await getVitals()
      setData(res.data)
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setLoading(false)
    }
  }

  const create = async (body: VitalBody): Promise<void> => {
    await createVital(body)
    await fetchAll()
  }

  const update = async (id: number, body: VitalBody): Promise<void> => {
    await updateVital(id, body)
    await fetchAll()
  }

  const remove = async (id: number): Promise<void> => {
    await deleteVital(id)
    await fetchAll()
  }

  useEffect(() => { void fetchAll() }, [])

  return { data, loading, error, fetchAll, create, update, remove }
}
