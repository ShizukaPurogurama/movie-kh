import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { AppLayout } from '@/components/layout/AppLayout';
import { ScrollToTop } from '@/components/shared/ScrollToTop';
import { AdminGuestRoute } from '@/routes/AdminGuestRoute';
import { AdminRoute } from '@/routes/AdminRoute';
import { ProtectedRoute } from '@/routes/ProtectedRoute';

const HomePage = lazy(() => import('@/pages/HomePage').then((module) => ({ default: module.HomePage })));
const BrowsePage = lazy(() =>
  import('@/pages/BrowsePage').then((module) => ({ default: module.BrowsePage })),
);
const SearchPage = lazy(() =>
  import('@/pages/SearchPage').then((module) => ({ default: module.SearchPage })),
);
const VideoDetailsPage = lazy(() =>
  import('@/pages/VideoDetailsPage').then((module) => ({ default: module.VideoDetailsPage })),
);
const PlayerPage = lazy(() =>
  import('@/pages/PlayerPage').then((module) => ({ default: module.PlayerPage })),
);
const CategoryPage = lazy(() =>
  import('@/pages/CategoryPage').then((module) => ({ default: module.CategoryPage })),
);
const AuthPage = lazy(() => import('@/pages/AuthPage').then((module) => ({ default: module.AuthPage })));
const ProfilePage = lazy(() =>
  import('@/pages/ProfilePage').then((module) => ({ default: module.ProfilePage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/AdminDashboardPage').then((module) => ({ default: module.AdminDashboardPage })),
);
const AdminLoginPage = lazy(() =>
  import('@/pages/AdminLoginPage').then((module) => ({ default: module.AdminLoginPage })),
);
const AdminUnauthorizedPage = lazy(() =>
  import('@/pages/AdminUnauthorizedPage').then((module) => ({
    default: module.AdminUnauthorizedPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
);

const RouteLoader = () => (
  <div className="mx-auto max-w-6xl px-4 py-24 text-center text-slate-400">Loading...</div>
);

const App = () => (
  <BrowserRouter>
    <ScrollToTop />
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/titles/:videoId" element={<VideoDetailsPage />} />
          <Route path="/watch/:videoId" element={<PlayerPage />} />
          <Route path="/watch/:videoId/:episodeId" element={<PlayerPage />} />
          <Route path="/categories/:categorySlug" element={<CategoryPage />} />
          <Route path="/auth" element={<AuthPage />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/profile" element={<ProfilePage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>

        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="login" replace />} />

          <Route element={<AdminGuestRoute />}>
            <Route path="login" element={<AdminLoginPage />} />
          </Route>

          <Route path="unauthorized" element={<AdminUnauthorizedPage />} />

          <Route element={<AdminRoute />}>
            <Route path="dashboard" element={<AdminDashboardPage />} />
          </Route>

          <Route path="*" element={<Navigate to="unauthorized" replace />} />
        </Route>
      </Routes>
    </Suspense>
  </BrowserRouter>
);

export default App;
