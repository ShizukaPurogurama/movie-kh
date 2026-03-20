import { Link } from 'react-router-dom';

export const Footer = () => (
  <footer className="relative z-10 border-t border-slate-800 bg-slate-950/92">
    <div className="page-container grid gap-8 py-12 md:grid-cols-[1.4fr,1fr,1fr]">
      <div className="space-y-4">
        <p className="font-display text-2xl text-white">Animatrix</p>
        <p className="max-w-md text-sm leading-7 text-slate-400">
          A calm, reliable place to browse anime films, series, and late-night watchlist picks.
        </p>
        <p className="text-sm leading-7 text-slate-500">
          Guests can explore the catalog freely. Sign in only when you want to save progress, keep
          a list, or join the discussion.
        </p>
      </div>
      <div className="space-y-3">
        <p className="eyebrow">Explore</p>
        <div className="flex flex-col gap-2 text-sm text-slate-300">
          <Link className="transition-colors duration-150 hover:text-white" to="/browse">
            Browse
          </Link>
          <Link className="transition-colors duration-150 hover:text-white" to="/categories/movies">
            Movies
          </Link>
          <Link className="transition-colors duration-150 hover:text-white" to="/categories/series">
            Series
          </Link>
          <Link className="transition-colors duration-150 hover:text-white" to="/search">
            Search
          </Link>
        </div>
      </div>
      <div className="space-y-3">
        <p className="eyebrow">Experience</p>
        <div className="flex flex-col gap-2 text-sm text-slate-300">
          <span>Open browsing for guests</span>
          <span>Comfortable search and discovery</span>
          <span>Clear playback and library tools</span>
        </div>
      </div>
    </div>
  </footer>
);
