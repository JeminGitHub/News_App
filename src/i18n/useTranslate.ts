import { useAppSelector } from '../Redux/selectors/hooks';
import { translations } from './translations';
import type { TranslationKey } from './translations';

export const useTranslate = () => {
  const language = useAppSelector((state) => state.language.current);
  
  return (key: TranslationKey): string => {
    return translations[language][key];
  };
};
