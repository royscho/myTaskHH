import { configureStore } from '@reduxjs/toolkit'
import { vitalsApi } from './vitalsApi'
import { uiSlice } from './uiSlice'

export const store = configureStore({
  reducer: {
    [vitalsApi.reducerPath]: vitalsApi.reducer,
    ui: uiSlice.reducer,
  },
  middleware: (getDefault) => getDefault().concat(vitalsApi.middleware),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
