import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  language: 'he',
  fontSize: 16
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.language = state.language === 'he' ? 'en' : 'he'
    },
    changeFontSize: (state, action) => {
      state.fontSize = Math.min(30, Math.max(10, action.payload))
    },
    resetSettings: () => initialState
  }
})

export const { toggleLanguage, changeFontSize, resetSettings } = settingsSlice.actions
export default settingsSlice.reducer