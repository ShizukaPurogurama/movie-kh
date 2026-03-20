import { Menu, Search, UserRound, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const navigationItems = [
  { to: '/', label: 'Home' },
  { to: '/browse', label: 'Browse' },
  { to: '/categories/movies', label: 'Movies' },
  { to: '/categories/series', label: 'Series' },
  { to: '/categories/trending', label: 'Trending' },
];

export const Navbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout, profile } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSearch = (event) => {
    event.preventDefault();
    navigate(`/search?q=${encodeURIComponent(searchTerm.trim())}`);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/92 backdrop-blur-md">
      <div className="page-container flex items-center gap-2.5 py-2.5 md:gap-3 md:py-3">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-slate-100 font-display text-base font-semibold text-slate-950 sm:h-11 sm:w-11 sm:rounded-xl sm:text-lg">
            A
          </span>
          <div className="hidden min-w-0 sm:block">
            <p className="truncate font-display text-lg text-white">Animatrix</p>
            <p className="truncate text-[0.68rem] uppercase tracking-[0.24em] text-slate-500">
              Anime streaming
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {navigationItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-150',
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-300 hover:bg-slate-900/80 hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <form
          onSubmit={handleSearch}
          className="hidden min-w-0 flex-1 items-center gap-3 rounded-xl border border-slate-800 bg-slate-900/80 px-4 py-2.5 md:flex"
        >
          <Search className="h-4 w-4 text-slate-400" />
          <input
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
            placeholder="Search anime, movies, episodes..."
          />
        </form>

        <div className="ml-auto hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="btn-secondary px-4 py-2.5">
                <UserRound className="h-4 w-4" />
                {profile?.displayName ?? 'Profile'}
              </Link>
              <button type="button" onClick={logout} className="btn-ghost px-4 py-2.5">
                Logout
              </button>
            </>
          ) : (
            <Link to="/auth" className="btn-secondary px-4 py-2.5">
              Sign In
            </Link>
          )}
        </div>

        <div className="ml-auto flex items-center gap-1.5 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className="icon-button"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div className="border-t border-slate-800 bg-slate-950/98 px-3 py-3 md:hidden">
          <form
            onSubmit={handleSearch}
            className="mb-3 flex items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/80 px-3.5 py-3"
          >
            <Search className="h-4 w-4 text-slate-400" />
            <input
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-600"
              placeholder="Search titles..."
            />
          </form>
          <div className="flex flex-col gap-1.5">
            {navigationItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150',
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-300 hover:bg-slate-900/80 hover:text-white',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="surface-subtle mt-1.5 p-2.5">
              <p className="eyebrow">Account</p>
              <div className="mt-2.5 grid gap-2">
                {isAuthenticated ? (
                  <>
                    <Link to="/profile" onClick={() => setMenuOpen(false)} className="btn-secondary px-4 py-2.5">
                      Profile
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                      }}
                      className="btn-ghost justify-start px-4 py-2.5 text-left"
                    >
                      Logout
                    </button>
                  </>
                ) : (
                  <Link to="/auth" onClick={() => setMenuOpen(false)} className="btn-secondary px-4 py-2.5">
                    Sign In
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
};
