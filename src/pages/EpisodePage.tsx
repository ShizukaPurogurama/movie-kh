import { Link, useParams, useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useMemo } from 'react';
import { Spinner } from '../components/Spinner';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { useLoading } from '../hooks/useLoading';
import { useEpisodePageData, useAllSeries } from '../hooks/useFirebaseData';
import { generateSlug, Series, Episode } from '../lib/firebase';
import VideoPlayer from '../components/VideoPlayer';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

export const EpisodePage = () => {
  const { t } = useTranslation();
  const { loading: videoLoading, startLoading, stopLoading } = useLoading(true, 800);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [showPlayButton, setShowPlayButton] = useState(false);
  const [currentServer, setCurrentServer] = useState<number | null>(null);
  const [episodeSearchQuery, setEpisodeSearchQuery] = useState('');
  const [episodeSortOrder, setEpisodeSortOrder] = useState<'asc' | 'desc'>('desc');
  const [isCinemaMode, setIsCinemaMode] = useState(false);
  const [activeDialog, setActiveDialog] = useState<'light' | 'download' | null>(null);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  const navigate = useNavigate();
  const { series: allSeries } = useAllSeries();

  // Filter state for sidebar search
  const [category, setCategory] = useState('all');
  const [genre, setGenre] = useState('all');
  const [season, setSeason] = useState('all');
  const [status, setStatus] = useState('all');
  const [type, setType] = useState('all');
  const [order, setOrder] = useState('updated-desc');

  // Options derived from available data
  const genreOptions = useMemo(() => {
    return Array.from(new Set(allSeries.flatMap(s => s.genres))).sort();
  }, [allSeries]);

  const seasonOptions = useMemo(() => {
    return Array.from(new Set(allSeries.map(s => s.season).filter(Boolean))).sort(
      (a, b) => parseInt(a) - parseInt(b)
    );
  }, [allSeries]);

  const statusOptions = useMemo(() => {
    return Array.from(new Set(allSeries.map(s => s.badges?.[0]?.status).filter(Boolean))).sort();
  }, [allSeries]);

  const typeOptions = useMemo(() => {
    return Array.from(new Set(allSeries.map(s => s.badges?.[0]?.type).filter(Boolean))).sort();
  }, [allSeries]);

  const handleFilterSearch = () => {
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (genre !== 'all') params.set('genre', genre);
    if (season !== 'all') params.set('season', season);
    if (status !== 'all') params.set('status', status);
    if (type !== 'all') params.set('type', type);
    if (order && order !== 'updated-desc') params.set('order', order);
    navigate(`/search?${params.toString()}`);
  };

  const location = useLocation();
  const { slug } = useParams<{ slug: string }>();

  // State for managing current episode
  const [currentEpisode, setCurrentEpisode] = useState<Episode | null>(null);

  // Use optimized hook for episode page data
  const {
    series: currentSeries,
    episodes: relatedEpisodes,
    recommendedSeries,
    loading: isLoading,
    error: dataError,
    notFound
  } = useEpisodePageData(location.pathname);

  // Redirect to home when series not found
  useEffect(() => {
    if (notFound && !isLoading) {
      console.log("Series not found, redirecting to home page");
      navigate('/');
    }
  }, [notFound, isLoading, navigate]);

  // Log errors if Firebase fails
  useEffect(() => {
    if (dataError) {
      console.error("Firebase data loading error:", dataError);
    }
  }, [dataError]);

  // Sort and filter episodes
  const sortedEpisodes = useMemo(() => {
    let filtered = [...relatedEpisodes];
    
    // Apply search filter
    if (episodeSearchQuery.trim()) {
      filtered = filtered.filter(ep => 
        ep.episodeNumber.toLowerCase().includes(episodeSearchQuery.toLowerCase())
      );
    }
    
    // Apply sorting
    filtered.sort((a, b) => {
      const numA = parseInt(a.episodeNumber);
      const numB = parseInt(b.episodeNumber);
      return episodeSortOrder === 'asc' ? numA - numB : numB - numA;
    });
    
    return filtered;
  }, [relatedEpisodes, episodeSearchQuery, episodeSortOrder]);

  // Find current episode based on URL path
  useEffect(() => {
    if (sortedEpisodes.length > 0 && location.pathname) {
      const path = location.pathname;
      const episodeMatch = path.match(/episode-(\d+)/i);

      if (episodeMatch && episodeMatch[1]) {
        const episodeNumber = episodeMatch[1];
        const matchingEpisode = sortedEpisodes.find(ep =>
          ep.episodeNumber === episodeNumber ||
          ep.episodeNumber.includes(episodeNumber)
        );

        if (matchingEpisode) {
          console.log("Found matching episode:", matchingEpisode.episodeNumber);
          setCurrentEpisode(matchingEpisode);
        } else {
          // Default to first episode if no match, and update URL to match
          const fallbackEpisode = sortedEpisodes[0];
          console.log(`No matching episode ${episodeNumber}, redirecting to episode ${fallbackEpisode.episodeNumber}`);
          setCurrentEpisode(fallbackEpisode);
          // Replace URL with correct episode number without adding history
          const newPath = path.replace(/episode-\d+/i, `episode-${fallbackEpisode.episodeNumber}`);
          if (path !== newPath) {
            navigate(newPath, { replace: true });
          }
        }
      } else {
        // Default to first episode if no match
        console.log("No episode number in URL, using first episode");
        setCurrentEpisode(sortedEpisodes[0]);
      }
    }
  }, [sortedEpisodes, location.pathname]);

  // Handle video player loading
  useEffect(() => {
    if (currentEpisode && currentEpisode.videoServer) {
      setShowPlayButton(true);
      stopLoading();
    }
  }, [currentEpisode, stopLoading]);

  // Update the server selection logic
  useEffect(() => {
    if (currentEpisode && !currentServer) {
      const defaultServer = currentEpisode.videoServer.find(server => server.default);
      setCurrentServer(defaultServer?.serverId || currentEpisode.videoServer[0]?.serverId || null);
    }
  }, [currentEpisode]);

  // Reset video states when URL changes
  useEffect(() => {
    setVideoLoaded(false);
    setIsVideoPlaying(false);
    setShowPlayButton(false);
    setCurrentServer(null);
    setIsCinemaMode(false);
    setActiveDialog(null);
    setStatusNotice(null);
    startLoading();
  }, [location.pathname]);

  // Auto hide temporary status notice
  useEffect(() => {
    if (!statusNotice) return;

    const timer = window.setTimeout(() => {
      setStatusNotice(null);
    }, 2600);

    return () => window.clearTimeout(timer);
  }, [statusNotice]);

  // Allow closing dialogs with Escape key
  useEffect(() => {
    if (!activeDialog) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveDialog(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeDialog]);





  const handlePlayClick = () => {
    setShowPlayButton(false);
    setIsVideoPlaying(true);
    setVideoLoaded(true);
  };

  const handleLightAction = () => {
    setStatusNotice('Cinema light control is not available yet.');
    setActiveDialog(null);
  };

  const handleDownloadAction = () => {
    setStatusNotice('Download is not available yet. Please watch online for now.');

    setActiveDialog(null);
  };



  // Use data from Firebase/currentEpisode if available
  const episodeData = currentSeries && currentEpisode ? {
    id: currentSeries.seriesId,
    title: `${currentSeries.title} Episode ${currentEpisode.episodeNumber}`,
    seriesTitle: currentSeries.title,
    image: currentSeries.image,
    episodeNumber: currentEpisode.episodeNumber,
    episodeCode: `[${currentEpisode.episodeId}]`,
    quality: currentSeries.badges[0]?.quality || '4K',
    type: currentSeries.badges[0]?.type || 'movie',
    releaseDate: new Date(currentEpisode.updatedAt).toLocaleDateString('en-US', {
      month: 'long', day: 'numeric', year: 'numeric'
    }),
    views: Math.floor(Math.random() * 2000000).toString(),
    description: currentSeries.description,
    genres: currentSeries.genres,
    status: currentSeries.badges[0]?.status || 'Ongoing',
    network: 'Tencent Animation, Tencent Penguin Pictures',
    studio: 'BUILD DREAM',
    duration: '18 min. per ep.',
    season: currentSeries.season || '1',
    country: currentSeries.country,
    rating: '8.5',
    releaseYear: '(2023)'
  } : null;

  // Loading state - show skeleton while data is being fetched
  if (isLoading) {
    return (
      <div className="main-container py-2">
        <LoadingSkeleton type="page" />
      </div>
    );
  }

  // Error state
  if (dataError && !currentSeries) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-red-500">Error loading content. Please try again later.</p>
        <p className="text-gray-400 mt-2">URL: {location.pathname}</p>
        <Link to="/" className="text-brand-blue mt-4 hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  // No series found state
  if (!isLoading && (!currentSeries || !episodeData)) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-yellow-500">No series or episode data found for this URL.</p>
        <p className="text-gray-400 mt-2">URL: {location.pathname}</p>
        <Link to="/" className="text-brand-blue mt-4 hover:underline">
          Return to Home
        </Link>
      </div>
    );
  }

  // Function to sanitize title for URL
  const sanitizeForUrl = (text: string) => {
    return text.toLowerCase().replace(/\s/g, '-').replace(/[[\]()]/g, '');
  };

  return (
    <div className="main-container py-2">
      {isCinemaMode && (
        <div
          className="fixed inset-0 bg-black/75 backdrop-blur-[1px] z-30 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {episodeData && (
        <Helmet>
          <title>{`${episodeData.seriesTitle} Episode ${episodeData.episodeNumber} — English Sub`}</title>
          <meta name="description" content={episodeData.description.slice(0, 160)} />
          <meta property="og:title" content={`${episodeData.seriesTitle} Episode ${episodeData.episodeNumber} — Watch Online`} />
          <meta property="og:description" content={episodeData.description.slice(0, 200)} />
          <meta property="og:image" content={episodeData.image} />
          <script type="application/ld+json">{JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Episode',
            name: `${episodeData.seriesTitle} Episode ${episodeData.episodeNumber}`,
            partOfSeries: { '@type': 'TVSeries', name: episodeData.seriesTitle },
            image: episodeData.image,
            datePublished: new Date().toISOString(),
            description: episodeData.description,
            potentialAction: {
              '@type': 'WatchAction',
              target: {
                '@type': 'EntryPoint',
                urlTemplate: typeof window !== 'undefined' ? window.location.href : ''
              }
            }
          })}</script>
        </Helmet>
      )}
      {/* Warning message if using fallback data */}
      {dataError && dataError.message.includes('not found for URL') && (
        <div className="bg-yellow-900/20 border border-yellow-600 rounded p-3 mb-4">
          <p className="text-yellow-400 text-sm">
            ⚠️ The requested episode was not found. Showing similar content instead.
          </p>
          <p className="text-gray-400 text-xs mt-1">
            Requested URL: {location.pathname}
          </p>
        </div>
      )}

      {episodeData && (
          <>
            {/* Breadcrumb navigation */}
            <nav className="text-xs text-gray-400 mb-3">
              <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link> {' > '}
              <Link to={`/Movie/${sanitizeForUrl(episodeData.seriesTitle)}`} className="hover:text-brand-blue">
                {episodeData.seriesTitle}
              </Link> {' > '}
              <span className="text-brand-blue">{t('pages.seriesDetail.episodes')} {episodeData.episodeNumber} English Sub</span>
            </nav>

      {/* Episode title and series info */}
        <div className="mb-4">
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white mb-3 leading-tight">
            {episodeData.seriesTitle} {t('pages.seriesDetail.episodes')} {episodeData.episodeNumber} English Sub
          </h1>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex flex-col sm:flex-row gap-2">
            <a href="#" className="flex items-center justify-center gap-1 bg-[#25D366] px-3 py-2 rounded text-white text-xs sm:text-sm hover:bg-[#1da851] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" viewBox="0 0 448 512">
                <path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              <span className="hidden sm:inline">Join Whatsapp Channel</span>
              <span className="sm:hidden">WhatsApp</span>
            </a>
            <a href="#" className="flex items-center justify-center gap-1 bg-[#3aa9d7] px-3 py-2 rounded text-white text-xs sm:text-sm hover:bg-[#2e8bb5] transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 flex-shrink-0" viewBox="0 0 448 512">
                <path fill="currentColor" d="M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z" />
              </svg>
              <span className="hidden sm:inline">Join Telegram Channel</span>
              <span className="sm:hidden">Telegram</span>
            </a>
          </div>
        </div>
      </div>
      <br />
        <br />


      {/* Video player section */}
      <div className="flex flex-col xl:flex-row gap-4">
        {/* Video player container - left side */}
        <div className={`relative video-container w-full xl:w-3/4 bg-slate-100 dark:bg-[#1a1a2e] rounded overflow-hidden mb-4 ${isCinemaMode ? 'z-40 ring-1 ring-brand-blue/60 shadow-2xl shadow-black/70' : ''}`}>
          <div className="relative w-full" style={{ paddingTop: '56.25%' }}>
            {videoLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10">
                <Spinner size="large" withPulse />
              </div>
            )}

            {!isVideoPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-[#13131f]">
                {showPlayButton && currentEpisode && currentEpisode.videoServer && currentEpisode.videoServer.length > 0 && (
                  <button
                    onClick={handlePlayClick}
                    className="transform transition-transform duration-200 hover:scale-110 active:scale-95"
                  >
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center bg-yellow-500 hover:bg-yellow-400 shadow-lg">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6 sm:h-8 sm:w-8 text-white ml-1"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                    </div>
                  </button>
                )}
              </div>
            ) : (
              <div className="absolute inset-0 bg-gray-100 dark:bg-[#13131f]">
                {currentEpisode && currentEpisode.videoServer && currentEpisode.videoServer.length > 0 ? (
                  <VideoPlayer
                    url={currentEpisode.videoServer.find(server =>
                      server.serverId === currentServer
                    )?.videoURL || currentEpisode.videoServer[0]?.videoURL || ''}
                    title={`${episodeData?.seriesTitle} Episode ${episodeData?.episodeNumber}`}
                    onLoad={() => {
                      setVideoLoaded(true);
                      stopLoading();
                    }}
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Spinner size="large" withPulse />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Video controls */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] py-3 px-3 flex flex-col gap-3 text-xs">
            {/* Server selection */}
            <div className="w-full">
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white text-xs py-2 px-3 rounded border border-gray-200 dark:border-gray-800 w-full focus:border-brand-blue focus:outline-none"
                onChange={(e) => {
                  const newServerId = parseInt(e.target.value);
                  if (!newServerId) return;

                  const selectedServer = currentEpisode?.videoServer.find(
                    server => server.serverId === newServerId
                  );

                  if (selectedServer) {
                    setVideoLoaded(false);
                    setIsVideoPlaying(false);
                    setCurrentServer(newServerId);

                    setTimeout(() => {
                      setIsVideoPlaying(true);
                    }, 100);
                  }
                }}
                value={currentServer || ''}
              >
                <option value="">{t('pages.episode.server')}</option>
                {currentEpisode?.videoServer?.map(server => (
                  <option
                    key={server.serverId}
                    value={server.serverId}
                  >
                    {server.serverName}
                  </option>
                ))}
              </select>
            </div>

            {/* Control buttons */}
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start">

              <button
                onClick={() => setActiveDialog('light')}
                className="text-gray-700 dark:text-white hover:text-brand-blue flex items-center text-xs bg-gray-100 dark:bg-[#13131f] px-3 py-2 rounded border border-gray-200 dark:border-gray-800 hover:border-brand-blue transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                </svg>
                <span className="hidden sm:inline">Light Soon</span>
                <span className="sm:hidden">Soon</span>
              </button>
              <button
                onClick={() => setActiveDialog('download')}
                className="bg-red-600 hover:bg-red-700 text-white py-2 px-3 rounded flex items-center text-xs transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 sm:h-4 sm:w-4 mr-1 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                <span className="hidden sm:inline">Download Soon</span>
                <span className="sm:hidden">Soon</span>
              </button>
            </div>
          </div>
        </div>

        {/* Episode list - right side */}
        <div className={`w-full xl:w-1/4 bg-slate-100 dark:bg-[#1a1a2e] rounded p-4 transition-opacity ${isCinemaMode ? 'opacity-40 pointer-events-none select-none' : 'opacity-100'}`}>
          <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-4">Episode List</h2>
          
          {/* Search and Sort Controls */}
          <div className="mb-3 space-y-2">
            <input
              type="text"
              placeholder="Search episodes..."
              value={episodeSearchQuery}
              onChange={(e) => setEpisodeSearchQuery(e.target.value)}
              className="w-full bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white text-xs py-2 px-3 rounded border border-gray-200 dark:border-gray-800 focus:border-brand-blue focus:outline-none placeholder-gray-500"
            />
            <select
              value={episodeSortOrder}
              onChange={(e) => setEpisodeSortOrder(e.target.value as 'asc' | 'desc')}
              className="w-full bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white text-xs py-2 px-3 rounded border border-gray-200 dark:border-gray-800 focus:border-brand-blue focus:outline-none"
            >
              <option value="asc">Episode: Ascending (1 → Latest)</option>
              <option value="desc">Episode: Descending (Latest → 1)</option>
            </select>
          </div>
          
          <div className="space-y-2 max-h-[300px] sm:max-h-[400px] xl:max-h-[500px] overflow-y-auto custom-scrollbar">
            {sortedEpisodes.length > 0 ? (
              sortedEpisodes.map((episode, index) => (
                <Link
                  key={index}
                  to={`/${sanitizeForUrl(episodeData.seriesTitle)}-episode-${episode.episodeNumber}`}
                  className={`block p-3 rounded transition-colors duration-200 ${
                    currentEpisode?.episodeId === episode.episodeId
                      ? 'bg-brand-blue text-white shadow-md'
                      : 'hover:bg-gray-200 dark:hover:bg-[#13131f] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                  }`}
                  onClick={() => {
                    setVideoLoaded(false);
                    setIsVideoPlaying(false);
                    setShowPlayButton(false);
                    setCurrentServer(null);
                    startLoading();
                  }}
                >
                  <div className="text-xs sm:text-sm font-medium">Episode {episode.episodeNumber}</div>
                  <div
                    className={`text-xs mt-1 line-clamp-1 ${
                      currentEpisode?.episodeId === episode.episodeId
                        ? 'text-white/90'
                        : 'text-gray-500 dark:text-gray-500'
                    }`}
                  >
                    {`${episodeData.seriesTitle} Episode ${episode.episodeNumber}`}
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-8 text-gray-400 text-sm">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto mb-2 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <p>No episodes found</p>
                {episodeSearchQuery && (
                  <button
                    onClick={() => setEpisodeSearchQuery('')}
                    className="mt-2 text-brand-blue hover:underline text-xs"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Ad message */}
      <div className="bg-slate-100 dark:bg-[#1a1a2e] mb-6 p-3 text-center text-xs text-gray-500 dark:text-gray-400">
        <p className="text-sm text-gray-900 dark:text-white font-bold">Watch Now</p>
        <p>Watch the latest episodes of your favorite Movie series here. Enjoy high-quality streaming and a wide selection of genres.</p>
      </div>

      {/* Main grid for layout */}
      <div className="flex flex-col xl:flex-row gap-6">
        {/* Left column - 2/3 width */}
        <div className="xl:w-2/3">
          {/* New series section */}
          <div className="mb-8">
            <h2 className="text-sm sm:text-base font-bold text-gray-900 dark:text-white mb-4 border-b border-gray-200 dark:border-gray-800 pb-2">New Series</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-4 gap-3 sm:gap-4">
              {recommendedSeries.slice(0, 8).map((series, index) => (
                <div key={index} className="group">
                  <Link to={`/Movie/${generateSlug(series.title)}`} className="block">
                    <div className="relative rounded overflow-hidden mb-2 shadow-md hover:shadow-lg transition-shadow">
                    <img
                      src={series.image}
                      alt={series.title}
                        className="w-full h-auto aspect-[2/3] object-cover"
                      />
                      {series.badges?.[0]?.status && (
                        <div className="absolute top-1 left-1 bg-blue-600 text-white text-[9px] sm:text-[10px] px-1 sm:px-1.5 py-0.5 rounded">
                          {series.badges[0]?.status}
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
                    </div>
                    <h3 className="text-gray-900 dark:text-white text-xs sm:text-sm font-medium group-hover:text-brand-blue line-clamp-2 leading-tight">
                    {series.title}
                  </h3>
                </Link>
                  <div className="flex items-center text-[9px] sm:text-[10px] text-gray-400 mt-1">
                    <span>EP: {series.latestEpisodeNumber || series.badges?.[0]?.currentEpisode || '?'}</span>
                    <span className="mx-1">•</span>
                    <span className="truncate">{series.badges?.[0]?.status || 'Unknown'}</span>
                  </div>
              </div>
            ))}
            </div>
          </div>
        </div>

        {/* Right column - 1/3 width */}
        <div className="lg:w-1/3">
          {/* Search section */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded p-4 mb-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">SEARCH YOUR Movie HERE</h2>
            <select
              className="w-full bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-2 px-3 mb-4 text-xs sm:text-sm"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              <option value="popular">Popular Today</option>
              <option value="top">Top Movies</option>
            </select>

            <h3 className="text-white text-sm font-medium mb-2">Filter Search</h3>
            <div className="grid grid-cols-2 gap-2 mb-4">
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-1 px-2 text-xs sm:text-sm"
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
              >
                <option value="all">Genre All</option>
                {genreOptions.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-1 px-2 text-xs sm:text-sm"
                value={season}
                onChange={(e) => setSeason(e.target.value)}
              >
                <option value="all">Season All</option>
                {seasonOptions.map((s) => (
                  <option key={s} value={s}>Season {s}</option>
                ))}
              </select>
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-1 px-2 text-xs"
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              >
                <option value="all">Status All</option>
                {statusOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-1 px-2 text-xs"
                value={type}
                onChange={(e) => setType(e.target.value)}
              >
                <option value="all">Type All</option>
                {typeOptions.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <select
                className="bg-gray-100 dark:bg-[#13131f] text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 rounded py-1 px-2 text-xs col-span-2"
                value={order}
                onChange={(e) => setOrder(e.target.value)}
              >
                <option value="updated-desc">Order by Default</option>
                <option value="updated-asc">Order by Oldest</option>
                <option value="title-asc">Title A → Z</option>
                <option value="title-desc">Title Z → A</option>
              </select>
            </div>

            <button
              onClick={handleFilterSearch}
              className="w-full bg-brand-blue hover:bg-blue-600 text-white py-1.5 rounded flex items-center justify-center text-sm"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
              </svg>
              Search
            </button>
      </div>

          {/* New series sidebar */}
          <div className="bg-slate-100 dark:bg-[#1a1a2e] rounded p-4 mb-6">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">New Series</h2>
            <div className="space-y-3">
              {recommendedSeries.slice(0, 4).map((series, index) => (
                <div key={index} className="flex space-x-3">
                  <Link to={`/Movie/${generateSlug(series.title)}`} className="flex-shrink-0 w-16">
                    <img
                      src={series.image}
                      alt={series.title}
                      className="w-full h-auto aspect-[2/3] object-cover rounded"
                    />
                  </Link>
                  <div>
                    <Link
                      to={`/Movie/${generateSlug(series.title)}`}
                      className="text-gray-900 dark:text-white text-xs font-medium hover:text-brand-blue line-clamp-2"
                    >
                      {series.title}
                    </Link>
                    <div className="text-[10px] text-gray-400 mt-1">
                      <div>Eps: {series.latestEpisodeNumber || series.badges?.[0]?.currentEpisode || '?'}</div>
                      <div>{series.badges?.[0]?.status || 'Unknown'}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {statusNotice && (
        <div className="fixed top-5 left-1/2 -translate-x-1/2 z-[80] bg-white dark:bg-[#1a1a2e] border border-brand-blue/60 text-gray-900 dark:text-white px-4 py-2 rounded-lg text-xs sm:text-sm shadow-xl">
          {statusNotice}
        </div>
      )}

      {activeDialog && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setActiveDialog(null)}
            aria-hidden="true"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeDialog === 'light' ? 'Light settings dialog' : 'Download dialog'}
            className="relative w-full max-w-md bg-white dark:bg-[#1a1a2e] border border-gray-200 dark:border-gray-700 rounded-xl shadow-2xl p-4 sm:p-5"
          >
            <h3 className="text-gray-900 dark:text-white text-base sm:text-lg font-semibold mb-2">
              {activeDialog === 'light'
                ? 'Light Control Coming Soon'
                : 'Download Coming Soon'}
            </h3>

            <p className="text-gray-600 dark:text-gray-300 text-xs sm:text-sm leading-relaxed mb-4">
              {activeDialog === 'light'
                ? 'Turn on/off light is not enabled yet. This button is currently informational only.'
                : `Direct download is not enabled yet for ${episodeData.seriesTitle} Episode ${episodeData.episodeNumber}. This button is currently informational only.`}
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setActiveDialog(null)}
                className="px-3 py-2 rounded bg-gray-100 dark:bg-[#13131f] border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:border-gray-400 dark:hover:border-gray-500 text-xs sm:text-sm transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={activeDialog === 'light' ? handleLightAction : handleDownloadAction}
                className={`px-3 py-2 rounded text-white text-xs sm:text-sm transition-colors ${
                  activeDialog === 'light'
                    ? 'bg-[#2f8ab3] hover:bg-[#25758a] text-white'
                    : 'bg-[#2f8ab3] hover:bg-[#25758a] text-white'
                }`}
              >
                {activeDialog === 'light'
                  ? 'Understood'
                  : 'Understood'}
              </button>
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
};
