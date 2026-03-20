import { ShieldAlert } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export const AdminUnauthorizedPage = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleSwitchAccount = async () => {
    await logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="page-container flex min-h-[calc(100vh-88px)] items-center py-12">
      <div className="mx-auto w-full max-w-4xl">
        <div className="surface-panel p-6 text-center sm:p-8">
          <div className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-xl border border-slate-800 bg-slate-950/90 text-slate-200">
            <ShieldAlert className="h-7 w-7" />
          </div>
          <p className="eyebrow mt-6">Restricted Area</p>
          <h1 className="mt-3 font-display text-4xl text-white">Access denied</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400">
            You do not have permission to access this area.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
            {isAuthenticated ? (
              <button type="button" onClick={handleSwitchAccount} className="btn-secondary">
                Use Another Account
              </button>
            ) : (
              <Link to="/admin/login" className="btn-secondary">
                Admin Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
