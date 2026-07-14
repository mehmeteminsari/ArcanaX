import {createSlice} from '@reduxjs/toolkit';

export interface SettingsState {
  localeValue: string;
  isOnboardingCompleted: boolean;
  hasSeenTarotIntro: boolean;
}
const initialState: SettingsState = {
  localeValue: 'en',
  isOnboardingCompleted: false,
  hasSeenTarotIntro: false,
};
export const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setLocale: (state, action) => {
      state.localeValue = action.payload;
    },
    setOnboardingCompleted: state => {
      state.isOnboardingCompleted = true;
    },
    setTarotIntroSeen: state => {
      state.hasSeenTarotIntro = true;
    },
  },
});
export const {setLocale, setOnboardingCompleted, setTarotIntroSeen} =
  settingsSlice.actions;
export default settingsSlice.reducer;
