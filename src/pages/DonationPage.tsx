import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export const DonationPage = () => {
  const { t } = useTranslation();
  const [selectedAmount, setSelectedAmount] = useState<number>(5);
  const amounts = [5, 10, 25, 50, 100];

  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.donation.title')}</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{t('footer.donate')}</span>
        </nav>
      </div>

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        {/* Description */}
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.donation.supportTitle')}</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            {t('pages.donation.supportText')}
          </p>
          
          {/* Why Donate */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">{t('pages.donation.whyDonate')}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-gray-100 dark:bg-[#13131f] rounded-lg p-4">
                <h4 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.donation.serverCosts')}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.donation.serverCostsDesc')}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] rounded-lg p-4">
                <h4 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.donation.contentAcquisition')}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.donation.contentAcquisitionDesc')}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] rounded-lg p-4">
                <h4 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.donation.development')}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.donation.developmentDesc')}</p>
              </div>
              <div className="bg-gray-100 dark:bg-[#13131f] rounded-lg p-4">
                <h4 className="text-gray-900 dark:text-white font-medium mb-2">{t('pages.donation.communityGrowth')}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{t('pages.donation.communityGrowthDesc')}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-300">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Fast servers</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>HD quality</span>
            </div>
            <div className="flex items-center">
              <svg className="w-5 h-5 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
              </svg>
              <span>Ad-free experience</span>
            </div>
          </div>
        </div>

        {/* Payment methods grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ABA Bank */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-brand-blue mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('pages.donation.aba')}</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{t('pages.donation.abaDesc')}</p>
            <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded mb-3">
              <p className="text-xs text-gray-400 mb-1">ABA Account</p>
              <p className="text-sm text-gray-900 dark:text-white break-all">YOUR_ABA_ACCOUNT</p>
            </div>
          </div>

          {/* Wing */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="flex items-center mb-4">
              <svg className="w-8 h-8 text-pink-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{t('pages.donation.wing')}</h3>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{t('pages.donation.wingDesc')}</p>
            <div className="bg-gray-100 dark:bg-[#13131f] p-3 rounded mb-3">
              <p className="text-xs text-gray-400 mb-1">Wing Account</p>
              <p className="text-sm text-gray-900 dark:text-white break-all">YOUR_WING_ACCOUNT</p>
            </div>
          </div>
        </div>

        {/* Thank You */}
        <div className="mt-8 bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">{t('pages.donation.thankYou')}</h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-lg mx-auto">
            {t('pages.donation.thankYouText')}
          </p>
        </div>
      </div>
    </div>
  );
}; 
