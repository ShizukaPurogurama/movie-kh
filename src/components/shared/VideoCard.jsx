import { Play, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCompactNumber, getVideoHref, getWatchHref } from '@/lib/utils';

export const VideoCard = ({ video, priority = false }) => (
  <article className="surface-panel overflow-hidden transition-colors duration-150 hover:border-slate-700">
    <Link to={getVideoHref(video.id)} className="relative block overflow-hidden">
      <img
        src={video.thumbnailUrl}
        alt={video.title}
        loading={priority ? 'eager' : 'lazy'}
        className="aspect-[16/10] w-full object-cover sm:aspect-[4/5]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/35 to-transparent" />
      <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 sm:inset-x-4 sm:top-4">
        <span className="meta-chip">{video.type}</span>
        <span className="meta-chip">
          <Star className="h-3.5 w-3.5 fill-gold text-gold" />
          {(video.ratingAverage || 0).toFixed(1)}
        </span>
      </div>
    </Link>
    <div className="space-y-3 p-3 sm:space-y-4 sm:p-5">
      <div className="space-y-1.5 sm:space-y-2">
        <Link
          to={getVideoHref(video.id)}
          className="line-clamp-2 font-display text-[0.98rem] leading-5 text-white sm:text-[1.35rem] sm:leading-7"
        >
          {video.title}
        </Link>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.64rem] uppercase tracking-[0.14em] text-slate-500">
          <span>{video.year}</span>
          <span>{formatCompactNumber(video.views)} views</span>
        </div>
        <p className="line-clamp-1 text-[0.78rem] leading-5 text-slate-400 sm:line-clamp-2 sm:text-sm sm:leading-6">
          {video.shortDescription}
        </p>
      </div>
      <div className="grid grid-cols-[1fr,auto] gap-2">
        <Link to={getWatchHref(video.id)} className="btn-primary min-w-0 px-3 py-2 sm:px-4 sm:py-2.5">
          <Play className="h-4 w-4" />
          Watch
        </Link>
        <Link to={getVideoHref(video.id)} className="btn-ghost px-3 py-2 sm:px-4 sm:py-2.5">
          Details
        </Link>
      </div>
    </div>
  </article>
);
