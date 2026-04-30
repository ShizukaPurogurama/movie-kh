import { useState, useEffect } from 'react';
import PWAUtils from '../lib/pwaUtils';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface PWAInstallButtonProps {
  className?: string;
  variant?: 'button' | 'menu-item';
  onInstallStart?: () => void;
  onInstallComplete?: () => void;
  showRefresh?: boolean;
}

export const PWAInstallButton = ({ 
  className = '', 
  variant = 'button',
  onInstallStart,
  onInstallComplete,
  showRefresh = false
}: PWAInstallButtonProps) => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState(false);

  useEffect(() => {
    // Always show the button for manual installation guidance or refresh
    setCanInstall(true);

    // Listen for beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      setDeferredPrompt(promptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleRefresh = async () => {
    try {
      await PWAUtils.clearCache();
      window.location.reload();
    } catch (error) {
      console.error('Refresh failed:', error);
      window.location.reload();
    }
  };

  const handleInstallClick = async () => {
    onInstallStart?.();

    // Priority 1: Use native install prompt (Android/Chrome/Edge)
    if (deferredPrompt) {
      try {
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        
        if (outcome === 'accepted') {
          console.log('PWA installed successfully');
          onInstallComplete?.();
          setCanInstall(false); // Hide button after successful install
        }
        
        setDeferredPrompt(null);
        return;
      } catch (error) {
        console.error('Install prompt failed:', error);
      }
    }

    // Priority 2: Smart device-specific handling
    if (PWAUtils.isAndroid()) {
      // Android without prompt - guide to browser menu
      showSmartInstallHint('Android: Tap browser menu → "Add to Home screen"');
    } else if (PWAUtils.isIOS()) {
      // iOS - direct to Share button
      showSmartInstallHint('iOS: Tap Share button → "Add to Home Screen"');
    } else if (PWAUtils.isHuawei()) {
      // Huawei - specific guidance
      showSmartInstallHint('Huawei: Tap menu → "Add to desktop"');
    } else {
      // Desktop browsers - try alternative methods
      tryAlternativeInstall();
    }
  };

  const showSmartInstallHint = (message: string) => {
    // Show a brief, non-intrusive hint instead of full modal
    const hint = document.createElement('div');
    hint.className = 'fixed top-4 left-1/2 transform -translate-x-1/2 bg-[#3aa9d7] text-white px-4 py-2 rounded-lg text-sm z-50 shadow-lg animate-slide-down';
    hint.textContent = message;
    document.body.appendChild(hint);
    
    setTimeout(() => {
      hint.remove();
    }, 4000);
  };

  const tryAlternativeInstall = () => {
    // For desktop browsers, try to trigger install via other methods
    if ('serviceWorker' in navigator) {
      // Check if already installable
      if (window.matchMedia('(display-mode: browser)').matches) {
        showSmartInstallHint('Desktop: Look for install icon in address bar');
      } else {
        showSmartInstallHint('App can be installed from browser menu');
      }
    } else {
      showSmartInstallHint('Install not available in this browser');
    }
  };

  // Show refresh option if requested and in standalone mode
  if (showRefresh && PWAUtils.isStandalone()) {
    if (variant === 'menu-item') {
      return (
        <button
          onClick={handleRefresh}
          className={`flex items-center gap-2 text-white hover:text-[#3aa9d7] py-1 text-sm w-full text-left ${className}`}
        >
          <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          Refresh App
        </button>
      );
    }
    
    return (
      <button
        onClick={handleRefresh}
        className={`flex items-center gap-1 bg-[#2f8ab3] hover:bg-[#25758a] text-white px-3 py-1.5 rounded text-xs font-medium transition-colors ${className}`}
      >
        <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 010 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
        </svg>
        Refresh
      </button>
    );
  }

  // Don't render if already installed and not showing refresh option
  if (PWAUtils.isStandalone() && !showRefresh) {
    return null;
  }

  // Smart button text based on capability
  const buttonText = deferredPrompt 
    ? (variant === 'menu-item' ? 'Install App' : 'Install')
    : (variant === 'menu-item' ? 'Add to Home' : 'Add');

  if (variant === 'menu-item') {
    return (
      <button
        onClick={handleInstallClick}
        className={`flex items-center gap-2 text-white hover:text-[#3aa9d7] py-1 text-sm w-full text-left ${className}`}
      >
        <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
        {buttonText}
      </button>
    );
  }

  return (
    <button
      onClick={handleInstallClick}
      className={`flex items-center gap-1 bg-[#3aa9d7] hover:bg-[#2f8ab3] text-white px-3 py-1.5 rounded text-xs font-medium transition-colors ${className}`}
    >
      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
      </svg>
      {buttonText}
    </button>
  );
};
