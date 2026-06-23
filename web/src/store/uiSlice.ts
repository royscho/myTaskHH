import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { RootState } from './store'

interface UiState {
  useRTK:  boolean
  search:  string
  sortBy:  'date' | 'bpm'
  order:   'asc' | 'desc'
}

const initialState: UiState = {
  useRTK: false,
  search: '',
  sortBy: 'date',
  order:  'desc',
}

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleRTK:   (state)                              => { state.useRTK = !state.useRTK },
    setSearch:   (state, action: PayloadAction<string>)           => { state.search = action.payload },
    setSortBy:   (state, action: PayloadAction<'date' | 'bpm'>)   => { state.sortBy = action.payload },
    setOrder:    (state, action: PayloadAction<'asc' | 'desc'>)   => { state.order  = action.payload },
  },
})

export const { toggleRTK, setSearch, setSortBy, setOrder } = uiSlice.actions

export const selectUi = (state: RootState) => state.ui
