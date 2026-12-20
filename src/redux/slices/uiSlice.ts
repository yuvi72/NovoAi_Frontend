
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Theme = 'light' | 'dark'

interface UIState {
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  theme: Theme
}

const initialState: UIState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  theme: typeof window !== 'undefined' && window.localStorage.getItem('nova-ai-theme') === 'light'
    ? 'light'
    : 'dark'
}

const uiSlice = createSlice({
  name: 'ui',
  initialState,

  reducers: {

    toggleSidebar: (state) => {
      state.sidebarOpen = !state.sidebarOpen
    },

    toggleSidebarCollapse: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed
    },

    setTheme: (state, action: PayloadAction<Theme>) => {
      state.theme = action.payload
    }

  }
})

export const {
  toggleSidebar,
  toggleSidebarCollapse,
  setTheme
} = uiSlice.actions

export default uiSlice.reducer
