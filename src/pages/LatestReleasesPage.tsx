import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAllSeries } from '../hooks/useFirebaseData';
import { Spinner } from '../components/Spinner';
import { generateSlug, fetchEpisodesBySeries } from '../lib/firebase';
import { compareSeriesByTitleAsc, compareSeriesByUpdatedDesc } from '../lib/sorting';

export const LatestReleasesPage = () => {
  const { t } = useTranslation();
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');
  const [filterType, setFilterType] = useState<string>('all');
  const [episodeCounts, setEpisodeCounts] = useState<Record<string | number, number>>({});
  const { series: allSeries, loading, error } = useAllSeries();

  // Fetch episode counts for all series
  useEffect(() => {
    const fetchEpisodeCounts = async () => {
      const counts: Record<string | number, number> = {};
      for (const series of allSeries) {
        const episodes = await fetchEpisodesBySeries(series.seriesId);
        counts[series.seriesId] = episodes.length;
      }
      setEpisodeCounts(counts);
    };

    if (allSeries.length > 0) {
      fetchEpisodeCounts();
    }
  }, [allSeries]);

  // Sort series
  const sortedSeries = [...allSeries].sort((a, b) => {
    if (sortBy === 'date') {
      return compareSeriesByUpdatedDesc(a, b);
    } else {
      return compareSeriesByTitleAsc(a, b);
    }
  });

  // Filter series by type
  const filteredSeries = sortedSeries.filter(series => {
    if (filterType.toLowerCase() !== 'all') {
      return series.badges.some(
        badge => badge.type?.toLowerCase() === filterType.toLowerCase()
      );
    }
    return true;
  });

  // Get unique types for filter dropdown (normalized)
  const uniqueTypes = Array.from(
    new Set(
      allSeries.flatMap(series => 
        series.badges
          .map(badge => badge.type)
          .filter(Boolean)
      )
    )
  ).sort();

  // Loading state
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Spinner size="large" withPulse />
        <p className="mt-4 text-white">Loading series...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-white">Error loading series</p>
      </div>
    );
  }

  return (
    <div className="main-container py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.latest.title')}</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{t('pages.latest.title')}</span>
        </nav>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as 'date' | 'title')}
          className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-4 py-2 rounded-lg border border-gray-300 dark:border-brand-border focus:outline-none focus:border-brand-blue text-xs sm:text-sm"
        >
          <option value="date">{t('pages.episode.descending')}</option>
          <option value="title">A-Z</option>
        </select>

        <select
          value={filterType}
          onChange={(e) => setFilterType(e.target.value)}
          className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-4 py-2 rounded-lg border border-gray-300 dark:border-brand-border focus:outline-none focus:border-brand-blue text-xs sm:text-sm"
        >
          <option value="all">{t('common.loading')}</option>
          {uniqueTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>

        {/* Filter status indicator */}
        <div className="text-sm text-gray-400">
          Showing {filteredSeries.length} of {allSeries.length} series
        </div>
      </div>

      {/* Series Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredSeries.map((series) => (
          <Link
            key={series.seriesId}
            to={`/Movie/${generateSlug(series.title)}`}
            className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg overflow-hidden hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200 group"
          >
            <div className="relative aspect-[2/3]">
              <img
                src={series.image}
                alt={series.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {series.badges[0]?.status && (
                <div className="absolute top-2 left-2 bg-[#ba2c38] text-white text-xs px-2 py-1 rounded">
                  {series.badges[0].status}
                </div>
              )}
              {series.badges[0]?.type && (
                <div className="absolute top-2 right-2 bg-[#3aa9d7] text-white text-xs px-2 py-1 rounded">
                  {series.badges[0].type}
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="text-gray-900 dark:text-white text-sm font-medium line-clamp-2 group-hover:text-brand-blue transition-colors">
                {series.title}
              </h3>
              <div className="flex items-center justify-between text-[11px]">
          <span className="text-gray-400">
            {episodeCounts[series.seriesId] || 0} {t('pages.seriesDetail.episodes')}
          </span>
                {series.badges[0]?.quality && (
                  <span className="bg-slate-200 dark:bg-[#2f2f4c] text-gray-800 dark:text-white px-1.5 py-0.5 rounded">
                    {series.badges[0].quality}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredSeries.length === 0 && (
      <div className="text-center py-12">
        <p className="text-gray-400">{t('common.error')}</p>
      </div>
      )}
    </div>
  );
}; 
