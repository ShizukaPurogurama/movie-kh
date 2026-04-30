import { useState, useEffect } from 'react';
import PWAUtils from '../lib/pwaUtils';
import { siteConfig } from '../config/site';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export const PWAInstallPrompt = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);
  const [installMessage, setInstallMessage] = useState(PWAUtils.getInstallMessage());

  useEffect(() => {
    // Don't show if already installed
    if (PWAUtils.isStandalone()) {
      return;
    }

    // Listen for beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
      setShowInstallPrompt(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // For iOS and other devices, show install prompt after a delay if not already installed
    // But be less aggressive since we now have persistent install buttons
    if ((PWAUtils.isIOS() || PWAUtils.isHuawei()) && !PWAUtils.isStandalone()) {
      const hasShownPrompt = localStorage.getItem('pwa-install-prompt-shown');
      const lastShown = localStorage.getItem('pwa-install-prompt-last-shown');
      const now = Date.now();
      
      // Only show if never shown before, or if it's been more than 24 hours since last shown
      if (!hasShownPrompt || (lastShown && now - parseInt(lastShown) > 24 * 60 * 60 * 1000)) {
        setTimeout(() => {
          setShowInstallPrompt(true);
          localStorage.setItem('pwa-install-prompt-last-shown', now.toString());
        }, 5000); // Show after 5 seconds (increased from 3)
      }
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      // Android/Chrome installation
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      
      if (outcome === 'accepted') {
        console.log('User accepted the install prompt');
      } else {
        console.log('User dismissed the install prompt');
      }
      
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    } else {
      // Manual installation instructions for iOS/Huawei
      localStorage.setItem('pwa-install-prompt-shown', 'true');
      setShowInstallPrompt(false);
    }
  };

  const handleDismiss = () => {
    setShowInstallPrompt(false);
    localStorage.setItem('pwa-install-prompt-shown', 'true');
    localStorage.setItem('pwa-install-prompt-last-shown', Date.now().toString());
  };

  // Don't show if already installed or dismissed
  if (PWAUtils.isStandalone() || !showInstallPrompt) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 bg-white dark:bg-[#1a1a2e] border border-[#3aa9d7] rounded-lg p-4 shadow-lg z-50 animate-slide-up">
      <div className="flex items-start gap-3">
            <img 
              src={siteConfig.logoPath} 
              alt={siteConfig.name} 
              className="w-12 h-12 rounded-xl object-cover shadow-sm"
              loading="lazy"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-tight truncate">
                {installMessage.title}
              </h3>
          <p className="text-gray-600 dark:text-gray-300 text-xs mb-3">
            {installMessage.message}
          </p>
          <div className="flex gap-2">
            <button
              onClick={handleInstallClick}
              className="bg-[#3aa9d7] hover:bg-[#2f8ab3] text-white px-3 py-1.5 rounded text-xs font-medium transition-colors"
            >
              {installMessage.buttonText}
            </button>
            <button
              onClick={handleDismiss}
              className="bg-gray-200 dark:bg-[#2f2f4c] hover:bg-gray-300 dark:hover:bg-[#3f3f5c] text-gray-800 dark:text-white px-3 py-1.5 rounded text-xs transition-colors"
            >
              Maybe later
            </button>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="text-gray-400 hover:text-gray-700 dark:hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      
      {/* Device-specific instructions */}
      {(PWAUtils.isIOS() || PWAUtils.isHuawei()) && showInstallPrompt && (
        <div className="mt-3 p-2 bg-gray-100 dark:bg-[#17171f] rounded text-xs text-gray-600 dark:text-gray-300">
          <div className="flex items-center gap-2 mb-1">
            <svg className="w-4 h-4 text-[#3aa9d7]" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 2a1 1 0 011 1v6.5l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 9.5V3a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
            <span className="font-medium">How to install:</span>
          </div>
          <ol className="list-decimal list-inside space-y-1 text-xs">
            {PWAUtils.showAddToHomeScreenGuidance().map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
};
