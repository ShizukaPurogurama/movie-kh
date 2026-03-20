import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { subscribePath } from '@/services/realtimeService';
import {
  loginWithEmail,
  logoutCurrentUser,
  registerWithEmail,
  subscribeAuth,
  updateUserRecord,
} from '@/services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  const [profile, setProfile] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [profileResolved, setProfileResolved] = useState(false);

  useEffect(() => {
    const unsubscribe = subscribeAuth((user) => {
      setSession(user);
      setAuthLoading(false);
      setProfileResolved(!user);
    });

    return () => unsubscribe?.();
  }, []);

  useEffect(() => {
    if (!session?.uid) {
      setProfile(null);
      setProfileResolved(true);
      return undefined;
    }

    setProfileResolved(false);

    return subscribePath(
      `users/${session.uid}`,
      (value) => {
        if (!value) {
          void updateUserRecord(session.uid, {
            email: session.email ?? '',
            displayName: session.displayName || session.email?.split('@')[0] || 'Viewer',
            avatar:
              session.avatar ||
              `https://api.dicebear.com/9.x/adventurer/svg?seed=${encodeURIComponent(
                session.displayName || session.email || 'Viewer',
              )}`,
            role: 'user',
            plan: 'Pulse',
            createdAt: new Date().toISOString(),
            lastLoginAt: new Date().toISOString(),
          });
        }

        setProfile(value ?? null);
        setProfileResolved(true);
      },
      (error) => {
        console.error(error);
        setProfile(null);
        setProfileResolved(true);
      },
    );
  }, [session?.avatar, session?.displayName, session?.email, session?.uid]);

  const loading = authLoading || (Boolean(session) && !profileResolved);

  const value = useMemo(
    () => ({
      user: session,
      profile: profile ?? session,
      loading,
      isAuthenticated: Boolean(session),
      isAdmin: (profile?.role ?? session?.role) === 'admin',
      login: loginWithEmail,
      register: registerWithEmail,
      logout: logoutCurrentUser,
      updateProfile: async (updates) => {
        if (!session?.uid) {
          return;
        }

        await updateUserRecord(session.uid, updates);
      },
    }),
    [loading, profile, session],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }

  return context;
};
