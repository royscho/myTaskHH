import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getVitals, createVital, updateVital, deleteVital } from '../api/vitals'
import { VitalBody } from '../types'

export function useVitals() {
  const qc = useQueryClient()
  const invalidate = () => qc.invalidateQueries({ queryKey: ['vitals'] })

  const query = useQuery({
    queryKey: ['vitals'],
    queryFn:  () => getVitals().then(r => r.data),
  })

  const create = useMutation({
    mutationFn: (data: VitalBody) => createVital(data),
    onSuccess:  invalidate,
  })

  const update = useMutation({
    mutationFn: ({ id, data }: { id: number; data: VitalBody }) => updateVital(id, data),
    onSuccess:  invalidate,
  })

  const remove = useMutation({
    mutationFn: (id: number) => deleteVital(id),
    onSuccess:  invalidate,
  })

  return {
    data:      query.data ?? [],
    isLoading: query.isLoading,
    isError:   query.isError,
    error:     query.error,
    refetch:   query.refetch,
    create,
    update,
    remove,
  }
}
