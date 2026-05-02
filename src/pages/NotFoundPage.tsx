import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const NotFoundPage = () => {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-brand-blue mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.notFound.title')}</h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
          {t('pages.notFound.description')}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/"
            className="bg-brand-blue text-white px-6 py-3 rounded-lg hover:bg-brand-darkblue transition-colors duration-200"
          >
            {t('pages.notFound.goHome')}
          </Link>
          <button
            onClick={() => window.history.back()}
            className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-6 py-3 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            Go Back
          </button>
        </div>

        <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          <Link
            to="/"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">Home</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Latest Updates</div>
          </Link>
          <Link
            to="/Movie"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">{t('pages.notFound.browse')}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Browse Series</div>
          </Link>
          <Link
            to="/network/tencent"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">Tencent</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Tencent Series</div>
          </Link>
          <Link
            to="/network/youku"
            className="bg-slate-100 dark:bg-[#1a1a2e] p-4 rounded-lg hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
          >
            <div className="text-gray-900 dark:text-white font-medium">YouKu</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">YouKu Series</div>
          </Link>
        </div>
      </div>
    </div>
  );
}; 
