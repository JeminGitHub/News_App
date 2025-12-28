import { useEffect } from 'react';
import { AppRouter } from './Router/AppRouter';
import { useAppDispatch, useAppSelector } from './Redux/selectors/hooks';
import { setTheme } from './Redux/slices/themeSlice';
import { setLanguage } from './Redux/slices/languageSlice';

function App() {
  
  // const mydispatch = useAppDispatch();
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme.mode);
  const language = useAppSelector((state) => state.language.current);

 
//  const userPreferences = () => {
//   const theme = localStorage.getItem('theme') as 'light' | 'dark' | null;
//   const language = localStorage.getItem('language') as 'en' | 'ar' | null;

//   if (theme) mydispatch(setTheme(theme));
//   if (language) mydispatch(setLanguage(language));
// };

// useEffect(() => {
//   userPreferences();
// }, []);


  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const savedLanguage = localStorage.getItem('language') as 'en' | 'ar' | null;
    
    if (savedTheme) {
      dispatch(setTheme(savedTheme));
    }
    if (savedLanguage) {
      dispatch(setLanguage(savedLanguage));
    }
  }, [dispatch]);

 
  useEffect(() => {
    const root = document.documentElement;

    root.classList.remove('light', 'dark');
    
   
    root.classList.add(theme);
    
 
    root.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    
    console.log('Theme applied:', theme); 
  }, [theme, language]);

  return <AppRouter />;
}

export default App;
