import { PlayCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatCompactNumber, getVideoHref, getWatchHref } from '@/lib/utils';

export const HeroSpotlight = ({ video, banner }) => {
  if (!video) {
    return null;
  }

  return (
    <section className="relative overflow-hidden rounded-xl border border-slate-800 bg-slate-950 shadow-card sm:rounded-[1.75rem]">
      <img
        src={video.bannerUrl}
        alt={video.title}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.94)_0%,rgba(2,6,23,0.88)_44%,rgba(2,6,23,0.58)_100%)]" />
      <div className="relative grid gap-4 px-4 py-4 sm:gap-8 sm:px-8 sm:py-8 lg:grid-cols-[1.15fr,0.85fr] lg:px-10 lg:py-10">
        <div className="space-y-4 sm:space-y-6">
          <div className="space-y-3 sm:space-y-4">
            <p className="eyebrow-strong">{banner?.kicker ?? 'Featured title'}</p>
            <h1 className="max-w-3xl font-display text-2xl leading-tight text-white sm:text-4xl lg:text-5xl">
              {banner?.headline ?? video.title}
            </h1>
            <p className="line-clamp-3 max-w-2xl text-[0.875rem] leading-6 text-slate-300 sm:text-base sm:leading-7">
              {banner?.subheadline ?? video.description}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            <span className="meta-chip">{video.type}</span>
            <span className="meta-chip">{video.year}</span>
            <span className="meta-chip">{formatCompactNumber(video.views)} views</span>
            <span className="meta-chip">
              {(video.ratingAverage || 0).toFixed(1)} rating
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <Link to={getWatchHref(video.id)} className="btn-primary">
              <PlayCircle className="h-5 w-5" />
              Start Watching
            </Link>
            <Link to={getVideoHref(video.id)} className="btn-secondary">
              View Details
            </Link>
          </div>

          <p className="max-w-2xl text-[0.875rem] leading-6 text-slate-400 sm:text-sm sm:leading-7">
            Browse the catalog freely. Sign in only when you want to save your place, keep a list,
            rate titles, or join the conversation.
          </p>
        </div>

        <div className="surface-subtle hidden gap-4 p-5 lg:grid">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="stat-card p-4">
              <p className="eyebrow">Studio</p>
              <p className="mt-3 text-sm font-medium text-white">{video.studio}</p>
            </div>
            <div className="stat-card p-4">
              <p className="eyebrow">Availability</p>
              <p className="mt-3 text-sm font-medium capitalize text-white">{video.status}</p>
            </div>
          </div>
          <div className="surface-soft p-4">
            <p className="eyebrow">Guest access</p>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Explore titles and open playback before signing in. Account features stay in the
              background until you need them.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {video.genres?.slice(0, 4).map((genre) => (
              <div key={genre} className="surface-soft p-4">
                <p className="eyebrow">Genre</p>
                <p className="mt-2 font-medium text-white">{genre}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
