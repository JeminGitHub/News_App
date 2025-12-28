import { useTranslate } from '../../i18n/useTranslate';

export const Footer = () => {
  const t = useTranslate();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center text-gray-600 dark:text-gray-400">
          <p>© {currentYear} {t('news')}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
