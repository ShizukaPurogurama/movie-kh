import { Link } from 'react-router-dom';
import { EpisodeCard } from '../components/EpisodeCard';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { useState } from 'react';
import { usePopularToday, useTopMovies, useAllSeries } from '../hooks/useFirebaseData';
import { Series, generateSlug, createEpisodeLink } from '../lib/firebase';
import { Spinner } from '../components/Spinner';
import {
  compareSeriesByCreatedDesc,
  compareSeriesByUpdatedDesc,
} from '../lib/sorting';

export const Home = () => {
  // Fetch data from Firebase using our custom hooks
  const { series: popularTodaySeries, loading: loadingPopular, error: popularError } = usePopularToday();
  const { movies: topMoviesSeries, loading: loadingMovies, error: moviesError } = useTopMovies();
  const { series: allSeries, loading: loadingAllSeries, error: allSeriesError } = useAllSeries();
  
  // Show all latest releases sorted by update date
  const latestReleases = allSeries.length > 0 
    ? [...allSeries]
        .sort(compareSeriesByUpdatedDesc)
        .slice(0, 8)
    : [];
    
  // Derive popular series from all series data
  const popularSeries = allSeries.length > 0 
    ? allSeries.filter(series => series.popularToday).slice(0, 5)
    : [];
    
  // For the new series section, we'll use the most recently created series
  const newSeries = allSeries.length > 0
    ? [...allSeries].sort(compareSeriesByCreatedDesc).slice(0, 5)
    : [];
    
  // Helper function to format genres to a string
  const formatGenres = (genres: string[]): string => genres.join(', ');

  // Loading state for sections - show skeleton cards
  if (loadingPopular || loadingMovies || loadingAllSeries) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
        <div className="md:col-span-8">
          <section className="mb-6">
            <div className="content-header">
              <h2 className="section-title mb-2">Popular Today</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {Array.from({ length: 4 }).map((_, index) => (
                <LoadingSkeleton key={index} type="card" />
              ))}
            </div>
          </section>

          <section className="mb-6">
            <div className="content-header">
              <div className="flex items-center justify-between mb-2">
                <h2 className="section-title">Latest Release</h2>
              </div>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {Array.from({ length: 8 }).map((_, index) => (
                <LoadingSkeleton key={index} type="card" />
              ))}
            </div>
          </section>
        </div>
      </div>
    );
  }

  // Error handling
  if (popularError || moviesError || allSeriesError) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <p className="text-red-500">Error loading content. Please try again later.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6">
      <div className="md:col-span-8">
        <section className="mb-6">
          <div className="content-header">
            <h2 className="section-title mb-2">Popular Today</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {popularTodaySeries.slice(0, 4).map((series) => (
              <EpisodeCard key={series.seriesId} series={series} />
            ))}
          </div>
        </section>

        <div className="flex space-x-2 justify-center my-4">
          <a
            href="https://whatsapp.com/channel/0029Va5Qi4q5kg761VVovt0H"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center space-x-1 text-xs py-1.5 px-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 448 512">
              <path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
            </svg>
            <span>Join Whatsaap Channel</span>
          </a>
          <a
            href="https://t.me/kh_Donghua_1"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary flex items-center space-x-1 text-xs py-1.5 px-2"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 448 512">
              <path fill="currentColor" d="M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z" />
            </svg>
            <span>Join Telegram</span>
          </a>
        </div>

        <section className="mb-6">
          <div className="content-header">
            <div className="flex items-center justify-between mb-2">
              <h2 className="section-title">Latest Release</h2>
              <Link to="/latest-releases" className="text-donghua-blue text-xs font-normal hover:underline">View All</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {latestReleases.map((series) => (
              <EpisodeCard key={series.seriesId} series={series} isMovie={series.badges[0]?.type?.toLowerCase() === 'movie'} />
            ))}
          </div>
        </section>

        <section className="mb-6">
          <div className="content-header">
            <h2 className="section-title mb-2">Top Movies</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {topMoviesSeries.slice(0, 4).map((series) => (
              <EpisodeCard key={series.seriesId} series={series} isMovie={true} />
            ))}
          </div>
        </section>
      </div>

      <div className="md:col-span-4">
        <section className="mb-6">
          <div className="content-header">
            <div className="flex items-center justify-between mb-2">
              <h2 className="section-title">Popular Series</h2>
              <Link to="/popular-series" className="text-donghua-blue text-xs font-normal hover:underline">View All</Link>
            </div>
          </div>
          <div className="space-y-2.5">
            {popularSeries.map((series) => (
              <div key={series.seriesId} className="bg-gray-100 dark:bg-donghua-cardbg p-2 rounded-md flex space-x-2.5">
                <Link to={`/anime/${generateSlug(series.title)}`} className="flex-shrink-0 w-20">
                  <div className="relative aspect-w-2 aspect-h-3">
                <img
                  src={series.image}
                  alt={series.title}
                      className="rounded-md object-cover w-full h-full"
                />
              </div>
                </Link>
                <div className="flex-grow min-w-0">
                  <h3 className="text-sm text-gray-900 dark:text-white line-clamp-2 mb-1.5">
                    <Link to={`/anime/${generateSlug(series.title)}`} className="hover:text-donghua-blue">
                      {series.title}
                    </Link>
                  </h3>
                  <p className="text-xs text-gray-400 mb-1 truncate">{formatGenres(series.genres)}</p>

                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-6">
          <div className="content-header">
            <div className="flex items-center justify-between mb-2">
              <h2 className="section-title">New Series</h2>
              <Link to="/newest" className="text-donghua-blue text-xs font-normal hover:underline">View All</Link>
            </div>
          </div>
          <div className="space-y-2.5">
            {newSeries.map((series) => (
              <div key={series.seriesId} className="bg-gray-100 dark:bg-donghua-cardbg p-2 rounded-md flex space-x-2.5">
                <Link to={`/anime/${generateSlug(series.title)}`} className="flex-shrink-0 w-20">
                  <div className="relative aspect-w-2 aspect-h-3">
                    <img
                      src={series.image}
                      alt={series.title}
                      className="rounded-md object-cover w-full h-full"
                    />
              </div>
                </Link>
                <div className="flex-grow min-w-0">
                  <h3 className="text-sm text-gray-900 dark:text-white line-clamp-2 mb-1.5">
                    <Link to={`/anime/${generateSlug(series.title)}`} className="hover:text-donghua-blue">
                      {series.title}
                    </Link>
                </h3>
                  <p className="text-xs text-gray-400 mb-1 truncate">{formatGenres(series.genres)}</p>

              </div>
            </div>
          ))}
        </div>
        </section>

        <section className="mb-6">
          <div className="content-header">
            <h2 className="section-title mb-2">Follow Us</h2>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <a
              href="https://www.facebook.com/profile.php?id=100094496880501"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn bg-[#1877F2] hover:bg-[#1877F2]/80"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 320 512">
                <path fill="currentColor" d="M279.14 288l14.22-92.66h-88.91v-60.13c0-25.35 12.42-50.06 52.24-50.06h40.42V6.26S260.43 0 225.36 0c-73.22 0-121.08 44.38-121.08 124.72v70.62H22.89V288h81.39v224h100.17V288z" />
              </svg>
              <span>Facebook</span>
            </a>
            <a
              href="https://t.me/kh_Donghua_1"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn bg-[#0088cc] hover:bg-[#0088cc]/80"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 448 512">
                <path fill="currentColor" d="M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z" />
              </svg>
              <span>Telegram</span>
            </a>
            <a
              href="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn bg-[#1DA1F2] hover:bg-[#1DA1F2]/80"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 512 512">
                <path fill="currentColor" d="M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z" />
              </svg>
              <span>Twitter</span>
            </a>
            <a
              href="https://whatsapp.com/channel/0029Va5Qi4q5kg761VVovt0H"
              target="_blank"
              rel="noopener noreferrer"
              className="social-btn bg-[#25D366] hover:bg-[#25D366]/80"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 448 512">
                <path fill="currentColor" d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </div>
  );
};
