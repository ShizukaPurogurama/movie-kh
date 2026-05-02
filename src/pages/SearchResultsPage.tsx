import { siteConfig } from '../config/site';
import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAllSeries } from '../hooks/useFirebaseData';
import { Spinner } from '../components/Spinner';
import { generateSlug } from '../lib/firebase';
import { Helmet } from 'react-helmet-async';
import {
  compareSeriesByTitleAsc,
  compareSeriesByUpdatedAsc,
  compareSeriesByUpdatedDesc,
} from '../lib/sorting';

export const SearchResultsPage = () => {
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const genre = searchParams.get('genre') || 'all';
  const season = searchParams.get('season') || 'all';
  const status = searchParams.get('status') || 'all';
  const type = searchParams.get('type') || 'all';
  const category = searchParams.get('category') || 'all';
  const order = searchParams.get('order') || 'updated-desc';

  const { series: allSeries, loading } = useAllSeries();

  // Memoize search results to prevent unnecessary recalculations
  const searchResults = useMemo(() => {
    let results = [...allSeries];

    // text search if q provided
    if (query.trim()) {
      const searchTerm = query.toLowerCase().trim();
      results = results.filter(series =>
        series.title.toLowerCase().includes(searchTerm) ||
        series.description.toLowerCase().includes(searchTerm) ||
        series.genres.some(genre => genre.toLowerCase().includes(searchTerm))
      );
    }

    // filters
    if (genre !== 'all') {
      results = results.filter(s => s.genres.includes(genre));
    }
    if (season !== 'all') {
      results = results.filter(s => s.season === season);
    }
    if (status !== 'all') {
      results = results.filter(s => s.badges?.[0]?.status === status);
    }
    if (type !== 'all') {
      results = results.filter(s => s.badges?.[0]?.type === type);
    }
    if (category === 'popular') {
      results = results.filter(s => s.popularToday === true);
    } else if (category === 'top') {
      results = results.filter(s => s.topMovies === true);
    }

    // ordering
    const sorters: Record<string, (a: (typeof results)[number], b: (typeof results)[number]) => number> = {
      'updated-desc': compareSeriesByUpdatedDesc,
      'updated-asc': compareSeriesByUpdatedAsc,
      'title-asc': compareSeriesByTitleAsc,
      'title-desc': (a, b) => compareSeriesByTitleAsc(b, a),
    };
    results.sort(sorters[order] || sorters['updated-desc']);

    return results;
  }, [allSeries, query, genre, season, status, type, category, order]);

  // Show loading state only on initial load
  if (loading && !searchResults.length) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <Spinner size="large" withPulse />
        <p className="mt-4 text-white">Loading...</p>
      </div>
    );
  }

  return (
    <div className="main-container py-8">
      <Helmet>
        <title>{query ? `Search: ${query} — {siteConfig.name}` : 'Search — {siteConfig.name}'}</title>
        <meta name="description" content={query ? `Search results for ${query} on {siteConfig.name}. Find movie series and movies.` : 'Search movie series and movies on {siteConfig.name}.'} />
        {!query && <meta name="robots" content="noindex,follow" />}
      </Helmet>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{t('pages.search.title')}</h1>
        <nav className="text-sm text-gray-400">
          <Link to="/" className="hover:text-brand-blue">{t('nav.home')}</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900 dark:text-white">{t('pages.search.title')}</span>
        </nav>
      </div>

      {/* Search query */}
      <div className="mb-6">
        <p className="text-gray-300">
          {searchResults.length > 0 
            ? `Found ${searchResults.length} results for "${query}"`
            : query.trim() 
              ? `No results found for "${query}"`
              : 'Start typing to search...'}
        </p>
      </div>

      {/* Results grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {searchResults.map((series) => (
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
              <h3 className="text-gray-900 dark:text-white font-medium line-clamp-2 mb-1 group-hover:text-brand-blue transition-colors">
                {series.title}
              </h3>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400">
                  {series.genres.slice(0, 2).join(', ')}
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

      {/* No results message */}
      {searchResults.length === 0 && query.trim() && !loading && (
        <div className="text-center py-12">
          <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{t('pages.search.title')}</h3>
          <p className="text-gray-400 mb-6">
            {t('pages.search.empty')}
          </p>
          <Link
            to="/"
            className="inline-block bg-brand-blue text-white px-6 py-3 rounded-lg hover:bg-brand-darkblue transition-colors duration-200"
          >
            {t('pages.search.browseAll')}
          </Link>
        </div>
      )}
    </div>
  );
}; 
