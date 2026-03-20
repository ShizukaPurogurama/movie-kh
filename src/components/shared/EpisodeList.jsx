import { Link } from 'react-router-dom';
import { cn, getWatchHref } from '@/lib/utils';

export const EpisodeList = ({ videoId, episodes, activeEpisodeId }) => (
  <div className="grid gap-2.5 sm:gap-3">
    {episodes.map((episode) => (
      <Link
        key={episode.id}
        to={getWatchHref(videoId, episode.id)}
        className={cn(
          'list-row px-3 py-3 transition-colors duration-150 sm:px-4 sm:py-4',
          activeEpisodeId === episode.id
            ? 'border-slate-600 bg-slate-900/92'
            : 'hover:border-slate-700 hover:bg-slate-900/86',
        )}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.2em] text-slate-500">
              Episode {episode.number}
            </p>
            <p className="mt-1 text-sm font-medium text-white sm:text-base">{episode.title}</p>
          </div>
          <span className="text-[0.68rem] uppercase tracking-[0.2em] text-slate-500">
            {episode.duration}
          </span>
        </div>
        <p className="mt-1.5 line-clamp-2 text-[0.8125rem] leading-5 text-slate-400 sm:mt-2 sm:text-sm">
          {episode.description}
        </p>
      </Link>
    ))}
  </div>
);
