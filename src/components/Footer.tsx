import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PWAInstallButton } from './PWAInstallButton';
import { siteConfig } from '../config/site';

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#f0f4f8] dark:bg-[#121218] border-t border-[#c8d3dd] dark:border-[#2f2f4c] pt-2">
      <div className="main-container">
        <div className="flex flex-wrap justify-center space-x-4 py-2 border-b border-gray-200 dark:border-[#2f2f4c]">
          <Link to="/privacy-policy" className="text-gray-600 dark:text-gray-300 hover:text-[#3aa9d7] text-xs">
            {t('footer.privacy')}
          </Link>
          <Link to="/disclaimer" className="text-gray-600 dark:text-gray-300 hover:text-[#3aa9d7] text-xs">
            {t('footer.disclaimer')}
          </Link>
          <Link to="/dmca" className="text-gray-600 dark:text-gray-300 hover:text-[#3aa9d7] text-xs">
            {t('footer.dmca')}
          </Link>
          <Link to="/contact-us" className="text-gray-600 dark:text-gray-300 hover:text-[#3aa9d7] text-xs">
            {t('footer.contact')}
          </Link>
        </div>

        <div className="py-3 text-center">
          <Link to="/">
            <img
              src={siteConfig.logoPath}
              className="h-8 w-auto inline-block"
              width={120}
              height={32}
              decoding="async"
              alt={siteConfig.name}
            />
          </Link>
          
          {/* Install app hint */}
          <div className="flex items-center justify-center gap-2 mt-2 mb-3">
            <PWAInstallButton className="text-xs" />
            <span className="text-xs text-gray-500">{t('footer.installApp')}</span>
          </div>
          
          <p className="text-center text-sm text-gray-400">
            {t('footer.copyright', { year: siteConfig.copyright.year, name: siteConfig.name, text: siteConfig.copyright.text })}
          </p>
          <p className="text-center text-xs text-gray-500 mt-2">
            {t('footer.disclaimer_text', { name: siteConfig.name })}
          </p>
        </div>
      </div>
    </footer>
  );
};
