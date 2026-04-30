import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PWAInstallPrompt } from './components/PWAInstallPrompt';
import PWAUtils from './lib/pwaUtils';
import { Home } from './pages/Home';
import { EpisodePage } from './pages/EpisodePage';
import { SeriesDetailPage } from './pages/SeriesDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { LatestReleasesPage } from './pages/LatestReleasesPage';
import { NewSeriesPage } from './pages/NewSeriesPage';
import { PopularSeriesPage } from './pages/PopularSeriesPage';
import { DonationPage } from './pages/DonationPage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { DisclaimerPage } from './pages/DisclaimerPage';
import { DMCAPage } from './pages/DMCAPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { AnimeHistoryPage } from './pages/AnimeHistoryPage';
import { SearchResultsPage } from './pages/SearchResultsPage';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const BASE_URL = 'https://website-donghua.site';

function DefaultMeta() {
  const location = useLocation();
  const canonical = `${BASE_URL}${location.pathname}${location.search}`;
  return (
    <Helmet>
      <title>KH-DONGHUA — Watch Chinese Donghua Anime Online Free</title>
      <meta name="description" content="Watch Chinese Donghua anime free in English sub. Latest releases, popular series, and movies. Mobile-friendly streaming." />
      <link rel="canonical" href={canonical} />
      <meta property="og:url" content={canonical} />
      <meta property="og:title" content="KH-DONGHUA — Watch Chinese Donghua Anime Online Free" />
      <meta property="og:description" content="Latest Donghua episodes and movies. Stream free with English sub." />
      <meta property="og:image" content="/kh-donghua-logo.png" />
    </Helmet>
  );
}

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('theme');
    if (stored === 'dark') return true;
    if (stored === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  // Sync class on mount and listen for system preference changes
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('theme')) {
        setDarkMode(e.matches);
      }
    };
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Register service worker for PWA functionality
  useEffect(() => {
    PWAUtils.registerServiceWorker();

    // Preload critical resources
    PWAUtils.preloadResources([
      '/kh-donghua-logo.png',
      '/manifest.webmanifest'
    ]);
  }, []);

  const toggleDarkMode = () => {
    const next = !darkMode;
    setDarkMode(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <Router>
      <div className="min-h-screen bg-[#dde3ea] dark:bg-donghua-darkbg text-gray-900 dark:text-white">
  <DefaultMeta />
        <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        <main className="main-container py-4">
          <div className="flex flex-col">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/renegade-immortal-xian-ni-episode-81" element={<EpisodePage />} />
              <Route path="/anime/:slug" element={<SeriesDetailPage />} />
              <Route path="/latest-releases" element={<LatestReleasesPage />} />
              <Route path="/newest" element={<NewSeriesPage />} />
              <Route path="/popular-series" element={<PopularSeriesPage />} />
              <Route path="/donation-page" element={<DonationPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/contact-us" element={<ContactPage />} />
              <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
              <Route path="/disclaimer" element={<DisclaimerPage />} />
              <Route path="/dmca" element={<DMCAPage />} />
              <Route path="/az-lists" element={<Navigate to="/latest-releases" replace />} />
              <Route path="/bookmarks" element={<BookmarksPage />} />
              <Route path="/anime-histroy" element={<AnimeHistoryPage />} />
              <Route path="/search" element={<SearchResultsPage />} />
              <Route path="/:slug" element={<EpisodePage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </div>
        </main>
        <Footer />
        <PWAInstallPrompt />
      </div>
    </Router>
  );
}

export default App;
