import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAllSeries } from '../hooks/useFirebaseData';
import { Spinner } from '../components/Spinner';
import { generateSlug } from '../lib/firebase';
import { compareSeriesByTitleAsc, compareSeriesByUpdatedDesc } from '../lib/sorting';

export const PopularSeriesPage = () => {
  const { t } = useTranslation();
  const { series: allSeries, loading, error } = useAllSeries();
  const [order, setOrder] = useState<'updated-desc' | 'title-asc'>('updated-desc');
  const [genre, setGenre] = useState<string>('all');

  const popularOnly = useMemo(() => allSeries.filter(s => s.popularToday === true), [allSeries]);

  const genres = useMemo(
    () => Array.from(new Set(popularOnly.flatMap(s => s.genres))).sort(),
    [popularOnly]
  );

  const filteredAndSorted = useMemo(() => {
    const filtered = genre.toLowerCase() === 'all' ? popularOnly : popularOnly.filter(s => s.genres.some(g => g.toLowerCase() === genre.toLowerCase()));

    const sorted = [...filtered].sort((a, b) => {
      if (order === 'updated-desc') {
        return compareSeriesByUpdatedDesc(a, b);
      }
      return compareSeriesByTitleAsc(a, b);
    });

    return sorted;
  }, [popularOnly, order, genre]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-80">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-80">
        <p className="text-red-500">Failed to load Popular Series. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="main-container">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.popular.title')}</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{t('pages.popular.title')}</span>
        </nav>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 mb-6">
        <select
          value={order}
          onChange={(e) => setOrder(e.target.value as 'updated-desc' | 'title-asc')}
          className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-4 py-2 rounded-lg border border-gray-300 dark:border-brand-border focus:outline-none focus:border-brand-blue text-xs sm:text-sm"
        >
          <option value="updated-desc">{t('pages.episode.descending')}</option>
          <option value="title-asc">A-Z</option>
        </select>

        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="bg-slate-100 dark:bg-[#1a1a2e] text-gray-900 dark:text-white px-4 py-2 rounded-lg border border-gray-300 dark:border-brand-border focus:outline-none focus:border-brand-blue text-xs sm:text-sm"
        >
          <option value="all">All Genres</option>
          {genres.map(g => (
            <option key={g} value={g}>{g}</option>
          ))}
        </select>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredAndSorted.map(series => (
          <Link
            key={series.seriesId}
            to={`/Movie/${generateSlug(series.title)}`}
            className="bg-slate-100 dark:bg-[#1a1a2e] rounded-lg overflow-hidden hover:bg-slate-200 dark:hover:bg-[#2f2f4c] transition-colors duration-200 group"
          >
            <div className="relative aspect-[2/3]">
              <img src={series.image} alt={series.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
              {series.badges[0]?.status && (
                <div className="absolute top-2 left-2 bg-[#ba2c38] text-white text-xs px-2 py-1 rounded">
                  {series.badges[0].status}
                </div>
              )}
            </div>
            <div className="p-3">
              <h3 className="text-gray-900 dark:text-white text-sm font-medium line-clamp-2 group-hover:text-brand-blue">
                {series.title}
              </h3>
              <div className="text-[11px] text-gray-400 mt-1 truncate">
                {series.genres.join(', ')}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

