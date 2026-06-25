import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { Session, User } from '@supabase/supabase-js';
import { supabase } from '../../../lib/supabase';
import type { Profile } from '../../../lib/database.types';

interface AuthState {
  session: Session | null;
  user: User | null;
  profile: Profile | null;
  loading: boolean;
}

interface AuthActions {
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

type UseAuth = AuthState & AuthActions;

const AuthContext = React.createContext<UseAuth | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = React.useState<Session | null>(null);
  const [user, setUser] = React.useState<User | null>(null);
  const [profile, setProfile] = React.useState<Profile | null>(null);
  const [loading, setLoading] = React.useState(true);
  const navigate = useNavigate();

  /* ── Fault-tolerant profile fetch ───────────────────── */

  const fetchProfileSafe = React.useCallback(async (userId: string): Promise<Profile | null> => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) throw error;
      return data as Profile;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      console.error('[AuthProvider] Profile fetch failed safely:', message);
      return null;
    }
  }, []);

  /* ── Session initialization + auth state listener ───── */

  React.useEffect(() => {
    let mounted = true;

    /**
     * RACE CONDITION FIX:
     * On /auth/callback the PKCE exchange hasn't completed yet,
     * so getSession() returns null. We skip initialization on that
     * route and let AuthCallback.tsx drive the exchange.
     */
    const isCallbackRoute = window.location.pathname === '/auth/callback';

    const initializeSession = async () => {
      try {
        const { data: { session: currentSession }, error } = await supabase.auth.getSession();

        if (error) throw error;

        /* On the callback route, don't resolve — let AuthCallback handle it */
        if (isCallbackRoute) return;

        let userProfile: Profile | null = null;
        if (currentSession?.user) {
          userProfile = await fetchProfileSafe(currentSession.user.id);
        }

        if (mounted) {
          setSession(currentSession);
          setUser(currentSession?.user ?? null);
          setProfile(userProfile);
        }
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : String(err);
        console.error('[AuthProvider] Session initialization error:', message);
      } finally {
        /* ALWAYS release the loading lock — prevents infinite spinner */
        if (mounted && !isCallbackRoute) {
          setLoading(false);
        }
      }
    };

    initializeSession();

    /* Listen for auth changes (token refresh, sign-in, sign-out, etc.) */
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        try {
          if (mounted) setLoading(true);

          let userProfile: Profile | null = null;
          if (newSession?.user) {
            userProfile = await fetchProfileSafe(newSession.user.id);

            /*
             * S-1 FALLBACK: If the DB trigger hasn't created the profile yet
             * (race condition on first OAuth login), create it client-side.
             * The trigger's ON CONFLICT clause prevents duplicates.
             */
            if (!userProfile && newSession.user) {
              try {
                const meta = newSession.user.user_metadata;
                await supabase.from('profiles').insert({
                  id: newSession.user.id,
                  role: 'patient' as const,
                  full_name: meta?.full_name || meta?.name || newSession.user.email?.split('@')[0] || 'Patient',
                  avatar_url: meta?.avatar_url || null,
                } as never);
                userProfile = await fetchProfileSafe(newSession.user.id);
              } catch (insertErr: unknown) {
                const msg = insertErr instanceof Error ? insertErr.message : String(insertErr);
                console.error('[AuthProvider] Profile creation fallback failed:', msg);
                /* Non-fatal — app continues with profile=null */
              }
            }
          }

          if (mounted) {
            setSession(newSession);
            setUser(newSession?.user ?? null);
            setProfile(userProfile);
          }
        } catch (err: unknown) {
          const message = err instanceof Error ? err.message : String(err);
          console.error('[AuthProvider] Auth state change error:', message);
        } finally {
          /* ALWAYS release the loading lock */
          if (mounted) setLoading(false);
        }
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [fetchProfileSafe]);

  /* ── Email/Password Auth ──────────────────────────── */

  const signIn = React.useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  }, []);

  const signUp = React.useCallback(async (email: string, password: string, fullName: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    });

    if (error) return { error: error.message };

    /* Create profile row (backup — trigger handles this too) */
    if (data.user) {
      try {
        await supabase.from('profiles').insert({
          id: data.user.id,
          role: 'patient' as const,
          full_name: fullName,
        } as never);
      } catch (err: unknown) {
        console.error('[AuthProvider] Profile insert on signup failed:', err);
      }
    }

    return { error: null };
  }, []);

  /* ── Google OAuth ────────────────────────────────── */

  const signInWithGoogle = React.useCallback(async () => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        queryParams: {
          access_type: 'offline',
          prompt: 'consent',
        },
      },
    });
    return { error: error?.message ?? null };
  }, []);

  /* ── Sign Out ────────────────────────────────────── */

  const signOut = React.useCallback(async () => {
    await supabase.auth.signOut();
    navigate('/login');
  }, [navigate]);

  const refreshProfile = React.useCallback(async () => {
    if (user) {
      const p = await fetchProfileSafe(user.id);
      setProfile(p);
    }
  }, [user, fetchProfileSafe]);

  const value = React.useMemo<UseAuth>(() => ({
    session,
    user,
    profile,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    signOut,
    refreshProfile,
  }), [session, user, profile, loading, signIn, signUp, signInWithGoogle, signOut, refreshProfile]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): UseAuth {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
