import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

export const AdminGuestRoute = () => {
  const { loading, isAdmin, isAuthenticated } = useAuth();

  if (loading) {
    return <div className="mx-auto max-w-6xl px-4 py-24 text-center text-slate-400">Loading...</div>;
  }

  if (isAuthenticated && isAdmin) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  if (isAuthenticated) {
    return <Navigate to="/admin/unauthorized" replace />;
  }

  return <Outlet />;
};
