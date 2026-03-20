import { useState } from 'react';
import toast from 'react-hot-toast';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { firebaseEnabled } from '@/lib/firebase';

export const AuthPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formState, setFormState] = useState({
    email: '',
    password: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || '/';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await login({
        email: formState.email,
        password: formState.password,
      });
      toast.success('Logged in');
      navigate(redirectTo, { replace: true });
    } catch {
      toast.error('Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container py-8">
      <div className="grid gap-6 lg:grid-cols-[0.9fr,1.1fr]">
        <section className="surface-panel p-6 sm:p-7">
          <p className="eyebrow">Member Access</p>
          <h1 className="mt-3 font-display text-4xl text-white sm:text-[2.8rem]">
            Sign in with confidence
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
            Account access is currently limited. Please sign in with your existing account when you
            want to save progress, keep favorites, and return to your queue.
          </p>

          <div className="mt-8 space-y-4">
            <div className="surface-subtle p-4">
              <p className="eyebrow">Before you sign in</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                Guests can still browse the catalog, search titles, and open playback before
                creating a routine.
              </p>
            </div>
            <div className="surface-subtle p-4">
              <p className="eyebrow">When access helps</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                Sign in when you want your watch progress, ratings, comments, and saved list to stay
                with you.
              </p>
            </div>
          </div>
        </section>

        <section className="surface-panel p-6 sm:p-7">
          <div className="max-w-md">
            <p className="eyebrow">Sign In</p>
            <h2 className="mt-3 font-display text-3xl text-white">Welcome back</h2>
            <p className="mt-3 text-sm leading-7 text-slate-400">
              Enter your details to continue where you left off.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
            <label className="space-y-2 text-sm text-slate-300">
              <span className="field-label">Email</span>
              <input
                type="email"
                value={formState.email}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, email: event.target.value }))
                }
                className="field-input"
                placeholder="you@example.com"
                required
              />
            </label>
            <label className="space-y-2 text-sm text-slate-300">
              <span className="field-label">Password</span>
              <input
                type="password"
                minLength={6}
                value={formState.password}
                onChange={(event) =>
                  setFormState((current) => ({ ...current, password: event.target.value }))
                }
                className="field-input"
                placeholder="Enter your password"
                required
              />
            </label>
            <button
              type="submit"
              disabled={submitting || !firebaseEnabled}
              className="btn-primary mt-2"
            >
              {submitting ? 'Checking access...' : 'Sign In'}
            </button>
            {!firebaseEnabled ? (
              <p className="text-xs leading-6 text-rose-300">Sign-in is temporarily unavailable.</p>
            ) : null}
          </form>

          <div className="mt-8 border-t border-slate-800 pt-5">
            <p className="text-sm leading-7 text-slate-500">
              Prefer to keep browsing first? Return to the{' '}
              <Link to="/" className="text-slate-300 transition-colors duration-150 hover:text-white">
                homepage
              </Link>{' '}
              or continue exploring the catalog.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
