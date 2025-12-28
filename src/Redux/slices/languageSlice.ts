import { createSlice } from '@reduxjs/toolkit';

interface LanguageState {
  current: 'en' | 'ar';
}

const getInitialLanguage = (): 'en' | 'ar' => {
  const stored = localStorage.getItem('language');
  return (stored === 'ar' || stored === 'en') ? stored : 'en';
};

const initialState: LanguageState = {
  current: getInitialLanguage(),
};

const languageSlice = createSlice({
  name: 'language',
  initialState,
  reducers: {
    toggleLanguage: (state) => {
      state.current = state.current === 'en' ? 'ar' : 'en';
      localStorage.setItem('language', state.current);
      document.documentElement.dir = state.current === 'ar' ? 'rtl' : 'ltr';
    },
    setLanguage: (state, action) => {
      state.current = action.payload;
      localStorage.setItem('language', state.current);
      document.documentElement.dir = state.current === 'ar' ? 'rtl' : 'ltr';
    },
  },
});

export const { toggleLanguage, setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
