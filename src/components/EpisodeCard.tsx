import { Link } from 'react-router-dom';
import { Series, createEpisodeLink, fetchEpisodesBySeries } from '../lib/firebase';

interface EpisodeCardProps {
  series: Series;
  isMovie?: boolean;
}

export const EpisodeCard = ({ series, isMovie = false }: EpisodeCardProps) => {
  // Extract the first badge for display
  const badge = series.badges[0];
  
  // Use the actual latest episode number if available (from fetch calculation), otherwise use badge
  const displayEpisode = series.latestEpisodeNumber || badge.currentEpisode || '';

  // Generate link based on series data
  const episodeLink = createEpisodeLink(series, displayEpisode);

  // Prefetch episode data on hover for better performance
  const handleMouseEnter = () => {
    // Prefetch episodes data for this series
    fetchEpisodesBySeries(series.seriesId).catch(console.error);
  };

  return (
    <div className="episode-card group" onMouseEnter={handleMouseEnter}>
      <Link to={episodeLink} className="block">
        <div className="relative pb-[150%] overflow-hidden rounded">
          <img
            src={series.image}
            alt={series.title}
            loading="lazy"
            width={300}
            height={450}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>

          {badge.status && (
            <div className="category-badge">
              {badge.status}
            </div>
          )}

          {badge.type && (
            <div className="episode-badge">
              {badge.type}
            </div>
          )}

          {!isMovie && displayEpisode && (
            <div className="episode-badge-quality flex items-center">
              Ep {displayEpisode} {badge.quality && <span className="ml-1">[{badge.quality}]</span>}
            </div>
          )}

          {isMovie && (
            <div className="episode-badge-quality">
              {badge.type}
            </div>
          )}

          <div className="play-icon">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
            </svg>
          </div>
        </div>
      </Link>
      <div className="mt-1.5 px-0.5 h-8">
        <h3 className="text-xs text-gray-900 dark:text-white line-clamp-2 group-hover:text-[#3aa9d7]">
          <Link to={episodeLink}>
            {series.title}
          </Link>
        </h3>
      </div>
    </div>
  );
};
