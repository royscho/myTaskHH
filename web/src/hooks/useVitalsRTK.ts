import {
  useGetVitalsQuery,
  useCreateVitalMutation,
  useUpdateVitalMutation,
  useDeleteVitalMutation,
} from '../store/vitalsApi'
import { Vital, VitalBody } from '../types'
import {
  filterByNotes,
  sortVitals,
  formatVitals,
  computeStats,
} from '../utils/vitalsOps'

interface UseVitalsRTKOptions {
  search?: string
  sortBy?: 'date' | 'bpm'
  order?: 'asc' | 'desc'
}

export function useVitalsRTK({
  search = '',
  sortBy = 'date',
  order = 'desc',
}: UseVitalsRTKOptions = {}) {
  const { data, isLoading, isError, error, refetch } = useGetVitalsQuery(
    undefined,
    {
      selectFromResult: ({ data, ...rest }) => {
        const all: Vital[] = data ?? []
        const filtered = search ? filterByNotes(all, search) : all
        const sorted = sortVitals(filtered, sortBy, order)
        const formatted = formatVitals(sorted)
        return { data: formatted, allData: all, ...rest }
      },
    },
  )

  const stats = computeStats(data ?? [])

  const [createVital] = useCreateVitalMutation()
  const [updateVital] = useUpdateVitalMutation()
  const [deleteVital] = useDeleteVitalMutation()

  return {
    data: data ?? [],
    stats,
    isLoading,
    isError,
    error,
    refetch,
    create: (body: VitalBody) => createVital(body).unwrap(),
    update: (id: number, body: VitalBody) =>
      updateVital({ id, data: body }).unwrap(),
    remove: (id: number) => deleteVital(id).unwrap(),
  }
}
