import { useState } from 'react';
import toast from 'react-hot-toast';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { firebaseEnabled } from '@/lib/firebase';

export const AdminLoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formState, setFormState] = useState({
    email: '',
    password: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const redirectTo = location.state?.from?.pathname || '/admin/dashboard';

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);

    try {
      await login({
        email: formState.email,
        password: formState.password,
      });
      toast.success('Signed in');
      navigate(redirectTo, { replace: true });
    } catch {
      toast.error('Unable to sign in. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container py-8">
      <div className="mx-auto max-w-5xl">
        <section className="surface-panel grid gap-6 p-6 sm:p-7 lg:grid-cols-[0.9fr,1.1fr]">
          <div className="space-y-4">
            <p className="eyebrow">Private Access</p>
            <h1 className="font-display text-4xl text-white sm:text-[2.8rem]">Admin sign in</h1>
            <p className="max-w-xl text-sm leading-7 text-slate-400">
              Use your authorized account to enter the private workspace for catalog and audience
              management.
            </p>
            <div className="surface-subtle p-4">
              <p className="eyebrow">Restricted workspace</p>
              <p className="mt-2 text-sm leading-7 text-slate-400">
                This area is reserved for trusted team members and follows the same calm, minimal
                interface as the public product.
              </p>
            </div>
          </div>

          <div>
            <p className="eyebrow">Continue Securely</p>
            <h2 className="mt-3 font-display text-3xl text-white">Enter your credentials</h2>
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
          </div>
        </section>
      </div>
    </div>
  );
};
