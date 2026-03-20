import { Link } from 'react-router-dom';
import { EmptyState } from '@/components/shared/EmptyState';

export const NotFoundPage = () => (
  <div className="mx-auto max-w-4xl px-4 py-12 md:px-6">
    <EmptyState
      title="Page not found"
      description="The page you’re looking for is not available."
      action={
        <Link
          to="/"
          className="rounded-full bg-gradient-to-r from-coral to-gold px-5 py-3 text-sm font-medium text-slate-950"
        >
          Back to Home
        </Link>
      }
    />
  </div>
);
