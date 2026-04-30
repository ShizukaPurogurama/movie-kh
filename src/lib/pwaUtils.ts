// PWA utility functions
const UPDATE_BANNER_ID = 'pwa-update-banner';

const removeUpdateBanner = () => {
  document.getElementById(UPDATE_BANNER_ID)?.remove();
};

export const PWAUtils = {
  // Check if the app is running in standalone mode
  isStandalone: () => {
    return window.matchMedia('(display-mode: standalone)').matches ||
           (window.navigator as any).standalone ||
           document.referrer.includes('android-app://');
  },

  // Check if device is iOS
  isIOS: () => {
    return /iPad|iPhone|iPod/.test(navigator.userAgent);
  },

  // Check if device is Android
  isAndroid: () => {
    return /Android/.test(navigator.userAgent);
  },

  // Check if device is Huawei (HarmonyOS or EMUI)
  isHuawei: () => {
    return /HUAWEI|Honor|HarmonyOS|EMUI/.test(navigator.userAgent);
  },

  // Check if PWA is installable
  isPWAInstallable: () => {
    return 'serviceWorker' in navigator && 'PushManager' in window;
  },

  // Get install prompt message based on device
  getInstallMessage: () => {
    if (PWAUtils.isIOS()) {
      return {
        title: 'Add to Home Screen',
        message: 'Tap Share → Add to Home Screen for the best experience.',
        buttonText: 'Got it!'
      };
    } else if (PWAUtils.isAndroid()) {
      return {
        title: 'Install KH-DONGHUA App',
        message: 'Install our app for faster access and offline viewing!',
        buttonText: 'Install'
      };
    } else if (PWAUtils.isHuawei()) {
      return {
        title: 'Add to Desktop',
        message: 'Add KH-DONGHUA to your desktop for quick access!',
        buttonText: 'Add'
      };
    } else {
      return {
        title: 'Install App',
        message: 'Install KH-DONGHUA for a better experience!',
        buttonText: 'Install'
      };
    }
  },

  // Register service worker
  registerServiceWorker: async () => {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker registered successfully:', registration);
        
        // Handle service worker updates
        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed') {
                if (navigator.serviceWorker.controller) {
                  // New content available, show update notification
                  PWAUtils.showUpdateAvailable();
                } else {
                  // Content is cached for first time
                  console.log('Content is cached for the first time!');
                }
              }
            });
          }
        });
        
        // Listen for controlling change
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          // New service worker has taken control, refresh the page
          if (PWAUtils.isStandalone()) {
            window.location.reload();
          }
        });
        
        return registration;
      } catch (error) {
        console.error('Service Worker registration failed:', error);
        return null;
      }
    }
    return null;
  },

  // Show update available notification
  showUpdateAvailable: () => {
    if (document.getElementById(UPDATE_BANNER_ID)) {
      return;
    }

    const updateBanner = document.createElement('div');
    updateBanner.id = UPDATE_BANNER_ID;
    updateBanner.className =
      'fixed inset-x-0 top-0 z-50 bg-[#3aa9d7] px-4 py-3 text-white shadow-lg';

    const content = document.createElement('div');
    content.className =
      'mx-auto flex max-w-4xl flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-center';

    const message = document.createElement('span');
    message.textContent = 'New version available!';

    const buttonGroup = document.createElement('div');
    buttonGroup.className = 'flex items-center justify-center gap-2';

    const updateButton = document.createElement('button');
    updateButton.type = 'button';
    updateButton.className =
      'rounded bg-white px-3 py-1 font-semibold text-[#3aa9d7] transition-colors hover:bg-slate-100';
    updateButton.textContent = 'Update Now';
    updateButton.addEventListener('click', () => {
      removeUpdateBanner();
      PWAUtils.updateApp();
    });

    const laterButton = document.createElement('button');
    laterButton.type = 'button';
    laterButton.className =
      'rounded border border-white px-3 py-1 transition-colors hover:bg-white/10';
    laterButton.textContent = 'Later';
    laterButton.addEventListener('click', removeUpdateBanner);

    buttonGroup.append(updateButton, laterButton);
    content.append(message, buttonGroup);
    updateBanner.appendChild(content);
    document.body.prepend(updateBanner);
  },

  // Update the app
  updateApp: () => {
    removeUpdateBanner();

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistration().then((registration) => {
        if (registration && registration.waiting) {
          // Tell the waiting service worker to skip waiting
          registration.waiting.postMessage({ type: 'SKIP_WAITING' });
        } else {
          // Force reload if no waiting worker
          window.location.reload();
        }
      });
    } else {
      window.location.reload();
    }
  },

  // Clear dynamic cache for fresh content
  clearCache: async () => {
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.getRegistration();
      if (registration && registration.active) {
        return new Promise((resolve) => {
          const messageChannel = new MessageChannel();
          messageChannel.port1.onmessage = (event) => {
            resolve(event.data.success);
          };
          registration.active!.postMessage(
            { type: 'CLEAR_CACHE' },
            [messageChannel.port2]
          );
        });
      }
    }
    return false;
  },

  // Add to home screen guidance
  showAddToHomeScreenGuidance: () => {
    const device = PWAUtils.isIOS() ? 'iOS' : PWAUtils.isAndroid() ? 'Android' : 'other';
    
    const guidance = {
      iOS: [
        'Tap the Share button (square with arrow)',
        'Scroll down and tap "Add to Home Screen"',
        'Tap "Add" to confirm'
      ],
      Android: [
        'Tap the menu button (three dots)',
        'Select "Add to Home screen" or "Install app"',
        'Tap "Add" or "Install" to confirm'
      ],
      other: [
        'Look for the install button in your browser',
        'Or check browser menu for "Install" option',
        'Follow the prompts to install'
      ]
    };

    return guidance[device as keyof typeof guidance] || guidance.other;
  },

  // Enable fullscreen mode
  enableFullscreen: () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if ((elem as any).webkitRequestFullscreen) {
      (elem as any).webkitRequestFullscreen();
    } else if ((elem as any).msRequestFullscreen) {
      (elem as any).msRequestFullscreen();
    }
  },

  // Handle orientation changes
  handleOrientationChange: (callback: () => void) => {
    window.addEventListener('orientationchange', callback);
    window.addEventListener('resize', callback);
  },

  // Preload critical resources
  preloadResources: (urls: string[]) => {
    urls.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.href = url;
      link.as = url.endsWith('.css') ? 'style' : 
                url.endsWith('.js') ? 'script' : 'fetch';
      document.head.appendChild(link);
    });
  }
};

export default PWAUtils;
