
import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface AuthState {
  user: unknown | null
  isAuthenticated: boolean
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  status: 'idle',
  error: null
}

const authSlice = createSlice({
  name: 'auth',
  initialState,

  reducers: {

    loginStart: (state) => {
      state.status = 'loading'
      state.error = null
    },

    loginSuccess: (state, action: PayloadAction<unknown>) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.status = 'succeeded'
      state.error = null
    },

    loginFailure: (state, action: PayloadAction<string>) => {
      state.status = 'failed'
      state.error = action.payload
    },

    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      state.status = 'idle'
      state.error = null
    },

    clearAuthError: (state) => {
      state.error = null
    }

  }
})

export const {
  loginStart,
  loginSuccess,
  loginFailure,
  logout,
  clearAuthError
} = authSlice.actions

export default authSlice.reducer
