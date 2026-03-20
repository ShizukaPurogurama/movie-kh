import { Outlet } from 'react-router-dom';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

export const AppLayout = () => (
  <div className="relative min-h-screen overflow-hidden">
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(148,163,184,0.06),transparent_30%),linear-gradient(180deg,rgba(15,23,42,0.14),transparent_28%)]" />
    <Navbar />
    <main className="relative z-10 pb-16">
      <Outlet />
    </main>
    <Footer />
  </div>
);
