import { Link, useParams, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Spinner } from '../components/Spinner';
import { useAllSeries, useSeriesById } from '../hooks/useFirebaseData';
import { generateSlug, Series, Episode } from '../lib/firebase';
import { Helmet } from 'react-helmet-async';
import { ViewedSeries, saveWatchHistoryEntry } from '../lib/watchHistory';

export const SeriesDetailPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const { t } = useTranslation();
  const [matchingSeriesId, setMatchingSeriesId] = useState<string | number | null>(null);
  const [currentSeries, setCurrentSeries] = useState<Series | null>(null);
  const [episodes, setEpisodes] = useState<Episode[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const [activeTab, setActiveTab] = useState<'episodes' | 'info'>('episodes');

  // Fetch all series first
  const { series: allSeries, loading: loadingAllSeries, error: allSeriesError } = useAllSeries();
  
  // Get series details once we've found a matching ID
  const { 
    series: seriesDetails, 
    episodes: seriesEpisodes, 
    loading: loadingSeriesDetails,
    error: seriesDetailsError
  } = useSeriesById(matchingSeriesId || 0);

  // Add series to history when it's loaded
  useEffect(() => {
    if (currentSeries) {
      const newEntry: ViewedSeries = {
        id: currentSeries.seriesId.toString(),
        title: currentSeries.title,
        slug: generateSlug(currentSeries.title),
        thumbnail: currentSeries.image,
        timestamp: Date.now()
      };

      saveWatchHistoryEntry(newEntry);
    }
  }, [currentSeries]);

  // Log errors if Firebase fails
  useEffect(() => {
    if (allSeriesError) {
      console.error("Firebase data loading error:", allSeriesError);
    }
  }, [allSeriesError]);

  // Find matching series based on URL path
  useEffect(() => {
    if (!allSeries.length || !slug) return;
    
    const matchingSeries = allSeries.find(series => {
      const seriesSlug = generateSlug(series.title);
      return seriesSlug === slug;
    });
    
    if (matchingSeries) {
  setMatchingSeriesId(matchingSeries.seriesId);
      setCurrentSeries(matchingSeries);
    }
  }, [allSeries, slug]);

  // Set episodes once series details are loaded
  useEffect(() => {
    if (seriesDetails && seriesEpisodes.length > 0) {
      setCurrentSeries(seriesDetails);
      setEpisodes(seriesEpisodes);
      setDataLoaded(true);
    }
  }, [seriesDetails, seriesEpisodes]);

  // Loading state
  if ((loadingAllSeries || loadingSeriesDetails) && !dataLoaded) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Spinner size="large" withPulse />
        <p className="mt-4 text-white">Loading series details...</p>
      </div>
    );
  }

  if (!currentSeries) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-gray-900 dark:text-white">Series not found</p>
      </div>
    );
  }

  // Function to sanitize title for URL
  const sanitizeForUrl = (text: string) => {
    return text.toLowerCase().replace(/\s/g, '-').replace(/[[\]()]/g, '');
  };

  return (
    <div className="main-container py-8">
      <Helmet>
        <title>{`${currentSeries.title} — Watch Online Free (English Sub)`}</title>
        <meta name="description" content={currentSeries.description.slice(0, 160)} />
        <meta property="og:title" content={`${currentSeries.title} — Watch Online Free`} />
        <meta property="og:description" content={currentSeries.description.slice(0, 200)} />
        <meta property="og:image" content={currentSeries.image} />
        <link rel="canonical" href={`https://website-movie.site${location.pathname}`} />
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'TVSeries',
          name: currentSeries.title,
          description: currentSeries.description,
          image: currentSeries.image,
          genre: currentSeries.genres,
          countryOfOrigin: currentSeries.country,
          numberOfSeasons: currentSeries.season,
        })}</script>
      </Helmet>
      {/* Breadcrumb navigation */}
      <nav className="text-xs text-gray-400 mb-6">
        <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link> {' > '}
        <span className="text-brand-blue">{currentSeries.title}</span>
      </nav>

      {/* Series header */}
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        {/* Series poster */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <div className="relative rounded-lg overflow-hidden">
            <img
              src={currentSeries.image}
              alt={currentSeries.title}
              className="w-full h-auto aspect-[2/3] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            {currentSeries.badges[0]?.status && (
              <div className="absolute top-2 left-2 bg-[#ba2c38] text-white text-xs px-2 py-1 rounded">
                {currentSeries.badges[0].status}
              </div>
            )}
          </div>
        </div>

        {/* Series info */}
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{currentSeries.title}</h1>
          
          <div className="flex flex-wrap gap-4 mb-4">
            {currentSeries.badges.map((badge, index) => (
              <div key={index} className="flex items-center gap-2">
                {badge.type && (
                  <span className="bg-[#3aa9d7] text-white text-xs px-2 py-1 rounded">
                    {badge.type}
                  </span>
                )}
                {badge.quality && (
                  <span className="bg-slate-200 dark:bg-[#2f2f4c] text-gray-800 dark:text-white text-xs px-2 py-1 rounded">
                    {badge.quality}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-6">
            <div>
              <span className="text-gray-400 text-sm">Status:</span>
              <p className="text-gray-900 dark:text-white">{currentSeries.badges[0]?.status || 'Unknown'}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Type:</span>
              <p className="text-gray-900 dark:text-white">{currentSeries.badges[0]?.type || 'Unknown'}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Country:</span>
              <p className="text-gray-900 dark:text-white">{currentSeries.country || 'Unknown'}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Season:</span>
              <p className="text-gray-900 dark:text-white">{currentSeries.season || '1'}</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Rating:</span>
              <p className="text-gray-900 dark:text-white">8.5</p>
            </div>
            <div>
              <span className="text-gray-400 text-sm">Release Year:</span>
              <p className="text-gray-900 dark:text-white">2023</p>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-gray-900 dark:text-white font-medium mb-2">Description</h2>
            <p className="text-gray-400 text-sm leading-relaxed">
              {currentSeries.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {currentSeries.genres.map((genre, index) => (
              <span
                key={index}
                className="bg-slate-200 dark:bg-[#1a1a2e] text-gray-800 dark:text-white text-xs px-3 py-1 rounded-full"
              >
                {genre}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <div className="flex border-b border-gray-200 dark:border-gray-800">
          <button
            onClick={() => setActiveTab('episodes')}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === 'episodes'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            {t('pages.seriesDetail.episodes')}
          </button>
          <button
            onClick={() => setActiveTab('info')}
            className={`px-4 py-2 text-sm font-medium ${
              activeTab === 'info'
                ? 'text-brand-blue border-b-2 border-brand-blue'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
            }`}
          >
            Information
          </button>
        </div>
      </div>

      {/* Tab content */}
      {activeTab === 'episodes' ? (
        episodes.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
            {episodes.map((episode) => (
              <Link
                key={episode.episodeId}
                to={`/${sanitizeForUrl(currentSeries.title)}-episode-${episode.episodeNumber}`}
                className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg overflow-hidden hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200"
              >
                <div className="p-3">
                  <div className="text-gray-900 dark:text-white font-medium">Episode {episode.episodeNumber}</div>
                  <div className="text-xs text-gray-400 mt-1">
                    {new Date(episode.updatedAt).toLocaleDateString()}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 text-brand-blue">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.seriesDetail.noEpisodes')}</h3>
            <p className="text-gray-400 mb-4">
              We're working on bringing you the episodes for {currentSeries.title}. 
              Please check back later.
            </p>
            <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Expected release: {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString()}</span>
            </div>
          </div>
        )
      ) : (
        <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-4">Details</h3>
              <div className="space-y-3">
                <div>
                  <span className="text-gray-400 text-sm">Status:</span>
                  <p className="text-gray-900 dark:text-white">{currentSeries.badges[0]?.status || 'Unknown'}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Type:</span>
                  <p className="text-gray-900 dark:text-white">{currentSeries.badges[0]?.type || 'Unknown'}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Country:</span>
                  <p className="text-gray-900 dark:text-white">{currentSeries.country || 'Unknown'}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Season:</span>
                  <p className="text-gray-900 dark:text-white">{currentSeries.season || '1'}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Rating:</span>
                  <p className="text-gray-900 dark:text-white">8.5</p>
                </div>
                <div>
                  <span className="text-gray-400 text-sm">Release Year:</span>
                  <p className="text-gray-900 dark:text-white">2023</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-gray-900 dark:text-white font-medium mb-4">{t('pages.seriesDetail.genres')}</h3>
              <div className="flex flex-wrap gap-2">
                {currentSeries.genres.map((genre, index) => (
                  <span
                    key={index}
                    className="bg-slate-200 dark:bg-[#2f2f4c] text-gray-800 dark:text-white text-xs px-3 py-1 rounded-full"
                  >
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 
