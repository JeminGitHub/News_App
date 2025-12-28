import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
interface ThemeState {
  mode: 'light' | 'dark';
}

const getInitialTheme = (): 'light' | 'dark' => {
  const stored = localStorage.getItem('theme');
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return 'light';
};

const initialState: ThemeState = {
  mode: getInitialTheme(),
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', state.mode);
    },
    setTheme: (state, action: PayloadAction<'light' | 'dark'>) => {
      state.mode = action.payload;
      localStorage.setItem('theme', state.mode);
    },
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;



// interface ThemePreferences {
//   currentTheme: 'light' | 'dark';
// }

// const readSavedTheme = (): 'light' | 'dark' => {
//   const value = localStorage.getItem('theme');
//   return value === 'dark' ? 'dark' : 'light';
// };

// const initialState: ThemePreferences = {
//   currentTheme: readSavedTheme(),
// };

// const themeSlice = createSlice({
//   name: 'theme',
//   initialState,
//   reducers: {
//     switchTheme(state) {
//       state.currentTheme =
//         state.currentTheme === 'light' ? 'dark' : 'light';
//       localStorage.setItem('theme', state.currentTheme);
//     },
//     applyTheme(state, action: PayloadAction<'light' | 'dark'>) {
//       state.currentTheme = action.payload;
//       localStorage.setItem('theme', state.currentTheme);
//     },
//   },
// });
