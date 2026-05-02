import { siteConfig } from '../config/site';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const AboutUsPage = () => {
  const { t } = useTranslation();

  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.about.title')}</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{t('pages.about.title')}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        {/* Mission Statement */}
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.about.ourMission')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {t('pages.about.missionText', { name: siteConfig.name })}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-brand-blue rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                </svg>
              </div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.about.qualityContent')}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.qualityDesc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-brand-blue rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.about.communityFirst')}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.communityDesc')}</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-brand-blue rounded-full flex items-center justify-center">
                <svg className="w-8 h-8 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.about.fastUpdates')}</h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.fastUpdatesDesc')}</p>
            </div>
          </div>
        </div>

        {/* What We Offer */}
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.about.whatWeOffer')}</h2>
          <div className="space-y-4">
            <div className="flex items-start">
              <svg className="w-6 h-6 text-brand-blue mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="text-gray-900 dark:text-white font-medium mb-1">{t('pages.about.extensiveLibrary')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.extensiveLibraryDesc')}</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-brand-blue mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="text-gray-900 dark:text-white font-medium mb-1">{t('pages.about.hdStreaming')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.hdStreamingDesc')}</p>
              </div>
            </div>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-brand-blue mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <div>
                <h3 className="text-gray-900 dark:text-white font-medium mb-1">{t('pages.about.regularUpdates')}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.about.regularUpdatesDesc')}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Our Story */}
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.about.ourStory')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {t('pages.about.storyText1', { name: siteConfig.name })}
          </p>
          <p className="text-gray-300">
            {t('pages.about.storyText2')}
          </p>
        </div>
      </div>
    </div>
  );
}; 
