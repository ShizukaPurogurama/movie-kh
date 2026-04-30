import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ViewedSeries,
  clearWatchHistory,
  getWatchHistory,
} from '../lib/watchHistory';

export const AnimeHistoryPage = () => {
  const [viewedSeries, setViewedSeries] = useState<ViewedSeries[]>([]);
  const [showInfo, setShowInfo] = useState(true);

  useEffect(() => {
    setViewedSeries(getWatchHistory());
  }, []);

  const clearHistory = () => {
    clearWatchHistory();
    setViewedSeries([]);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Anime History</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-donghua-blue">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">Anime History</span>
        </nav>
      </div>

      {/* Info Message */}
      {showInfo && (
        <div className="max-w-4xl mx-auto mb-8">
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6 relative">
            <button
              onClick={() => setShowInfo(false)}
              className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="flex items-start">
              <svg className="w-6 h-6 text-donghua-blue mr-3 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">About Anime History</h3>
                <p className="text-gray-400">
                  This page shows your recently viewed anime series. The history is automatically saved in your browser and will be cleared after 2 days. 
                  You can manually clear your history using the button below.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="max-w-4xl mx-auto">
        {viewedSeries.length > 0 ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Recently Viewed Series</h2>
              <button
                onClick={clearHistory}
                className="text-red-400 hover:text-red-300 text-sm flex items-center"
              >
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Clear History
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {viewedSeries.map((series) => (
                <Link
                  key={series.id}
                  to={`/anime/${series.slug}`}
                  className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform duration-200"
                >
                  <div className="aspect-video relative">
                    <img
                      src={series.thumbnail}
                      alt={series.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-gray-900 dark:text-white font-medium line-clamp-2">{series.title}</h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                      Viewed {new Date(series.timestamp).toLocaleDateString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </>
        ) : (
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No History Yet</h2>
              <p className="text-gray-400 mb-6">
                Your recently viewed anime series will appear here. Start watching some anime!
              </p>
              <Link
                to="/"
                className="inline-block bg-donghua-blue text-white px-6 py-3 rounded-lg hover:bg-donghua-darkblue transition-colors duration-200"
              >
                Browse Anime
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 
