import { ArrowUpRight, LayoutGrid, LogOut } from 'lucide-react';
import { Link, NavLink, Outlet } from 'react-router-dom';
import { ThemeToggle } from '@/components/shared/ThemeToggle';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

export const AdminLayout = () => {
  const { isAdmin, isAuthenticated, logout } = useAuth();

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.06),transparent_28%),linear-gradient(180deg,rgba(15,23,42,0.16),transparent_26%)]" />
      <div className="relative z-10">
        <header className="border-b border-slate-800 bg-slate-950/92 backdrop-blur-md">
          <div className="page-container flex flex-wrap items-center gap-3 py-4">
            <Link
              to={isAdmin ? '/admin/dashboard' : '/admin/login'}
              className="flex min-w-0 items-center gap-3"
            >
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-100 font-display text-lg font-semibold text-slate-950">
                A
              </span>
              <div className="min-w-0">
                <p className="truncate font-display text-lg text-white">Animatrix Control</p>
                <p className="truncate text-[0.68rem] uppercase tracking-[0.24em] text-slate-500">
                  Private Access
                </p>
              </div>
            </Link>

            <div className="ml-auto flex flex-wrap items-center gap-2">
              {isAdmin ? (
                <NavLink
                  to="/admin/dashboard"
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors duration-150',
                      isActive
                        ? 'border-slate-600 bg-slate-900 text-white'
                        : 'border-slate-800 bg-slate-900/75 text-slate-200 hover:border-slate-700 hover:bg-slate-800/80',
                    )
                  }
                >
                  <LayoutGrid className="h-4 w-4" />
                  Dashboard
                </NavLink>
              ) : null}
              <Link to="/" className="btn-secondary px-4 py-2.5">
                <ArrowUpRight className="h-4 w-4" />
                View Catalog
              </Link>
              <ThemeToggle />
              {isAuthenticated ? (
                <button type="button" onClick={logout} className="btn-ghost px-4 py-2.5">
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </button>
              ) : null}
            </div>
          </div>
        </header>

        <main>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
