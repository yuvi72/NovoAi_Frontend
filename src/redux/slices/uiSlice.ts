
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface UIState {
  sidebarOpen: boolean
  sidebarCollapsed: boolean
  theme: string
}

const initialState: UIState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  theme: 'dark'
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

    setTheme: (state, action: PayloadAction<string>) => {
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
