import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { Vital, VitalBody } from '../types'

export const vitalsApi = createApi({
  reducerPath: 'vitalsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000/api' }),
  tagTypes: ['Vital'],
  endpoints: builder => ({
    getVitals: builder.query<Vital[], void>({
      query: () => '/vitals',
      transformResponse: (res: { data: Vital[] }) => res.data,
      providesTags: result =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Vital' as const, id })),
              { type: 'Vital', id: 'LIST' },
            ]
          : [{ type: 'Vital', id: 'LIST' }],
    }),

    createVital: builder.mutation<Vital, VitalBody>({
      query: body => ({ url: '/vitals', method: 'POST', body }),
      transformResponse: (res: { data: Vital }) => res.data,
      invalidatesTags: [{ type: 'Vital', id: 'LIST' }],
    }),

    updateVital: builder.mutation<Vital, { id: number; data: VitalBody }>({
      query: ({ id, data }) => ({
        url: `/vitals/${id}`,
        method: 'PUT',
        body: data,
      }),
      transformResponse: (res: { data: Vital }) => res.data,
      invalidatesTags: (_result, _err, { id }) => [{ type: 'Vital', id }],
    }),

    deleteVital: builder.mutation<void, number>({
      query: id => ({ url: `/vitals/${id}`, method: 'DELETE' }),
      invalidatesTags: (_result, _err, id) => [
        { type: 'Vital', id },
        { type: 'Vital', id: 'LIST' },
      ],
    }),
  }),
})

export const {
  useGetVitalsQuery,
  useCreateVitalMutation,
  useUpdateVitalMutation,
  useDeleteVitalMutation,
} = vitalsApi
