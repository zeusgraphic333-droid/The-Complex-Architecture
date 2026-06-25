import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../../lib/supabase';
import { LoadingSpinner } from '../../../components/LoadingSpinner';

/**
 * AuthCallback — Handles the OAuth PKCE redirect from Supabase/Google.
 *
 * RACE CONDITION FIX:
 * Previously, this component was a passive loading screen relying on
 * `onAuthStateChange` in useAuth to detect the session. The problem:
 * `getSession()` resolves with null BEFORE the PKCE exchange completes,
 * causing AuthGuard to see `session: null` and redirect to /login.
 *
 * NOW: This component actively drives the PKCE exchange by:
 * 1. Extracting the `code` parameter from the URL
 * 2. Calling `exchangeCodeForSession(code)` directly
 * 3. Navigating to '/' ONLY after the exchange succeeds
 * 4. Falling back to /login on any error
 *
 * This component is NOT wrapped in AuthGuard (public route).
 */
export function AuthCallback() {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function handleCallback() {
      try {
        /* Extract the authorization code from the URL */
        const url = new URL(window.location.href);
        const code = url.searchParams.get('code');
        const errorParam = url.searchParams.get('error');
        const errorDescription = url.searchParams.get('error_description');

        /* Handle OAuth provider errors (e.g., user denied consent) */
        if (errorParam) {
          if (!cancelled) {
            setError(errorDescription || errorParam);
            setTimeout(() => navigate('/login', { replace: true }), 3000);
          }
          return;
        }

        /* If we have a code, exchange it for a session (PKCE) */
        if (code) {
          const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code);

          if (cancelled) return;

          if (exchangeError) {
            console.error('[AuthCallback] PKCE exchange failed:', exchangeError.message);
            setError(exchangeError.message);
            setTimeout(() => navigate('/login', { replace: true }), 3000);
            return;
          }

          /* SUCCESS — session is now established in storage */
          navigate('/portal', { replace: true });
          return;
        }

        /*
         * No code AND no error in URL — this can happen if:
         * - Supabase uses hash-based token delivery (implicit flow)
         * - The URL was already processed by detectSessionInUrl
         *
         * In this case, check if a session already exists.
         */
        const { data: { session } } = await supabase.auth.getSession();

        if (cancelled) return;

        if (session) {
          navigate('/portal', { replace: true });
        } else {
          /* Listen for onAuthStateChange as a last resort */
          const { data: { subscription } } = supabase.auth.onAuthStateChange(
            (event, session) => {
              if (event === 'SIGNED_IN' && session && !cancelled) {
                subscription.unsubscribe();
                navigate('/portal', { replace: true });
              }
            }
          );

          /* Safety timeout — if nothing resolves in 10s, redirect to login */
          setTimeout(() => {
            if (!cancelled) {
              subscription.unsubscribe();
              setError('Authentication timed out. Please try again.');
              setTimeout(() => navigate('/login', { replace: true }), 2000);
            }
          }, 10000);
        }
      } catch (err) {
        if (!cancelled) {
          console.error('[AuthCallback] Unexpected error:', err);
          setError('An unexpected error occurred during sign-in.');
          setTimeout(() => navigate('/login', { replace: true }), 3000);
        }
      }
    }

    handleCallback();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'var(--color-surface)',
        gap: 'var(--space-6)',
        animation: 'fadeIn var(--transition-slow) both',
      }}
    >
      {error ? (
        /* Error state */
        <div style={{ textAlign: 'center', maxWidth: '400px' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-danger-subtle)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 'var(--space-5)',
              fontSize: '24px',
              color: 'var(--color-danger)',
            }}
          >
            ✕
          </div>
          <p
            style={{
              fontSize: 'var(--font-size-md)',
              fontWeight: 'var(--font-weight-medium)' as never,
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)',
            }}
          >
            Sign-in failed
          </p>
          <p
            style={{
              fontSize: 'var(--font-size-sm)',
              color: 'var(--color-text-secondary)',
              lineHeight: 'var(--line-height-relaxed)',
              marginBottom: 'var(--space-4)',
            }}
          >
            {error}
          </p>
          <p
            style={{
              fontSize: 'var(--font-size-xs)',
              color: 'var(--color-text-tertiary)',
            }}
          >
            Redirecting to login...
          </p>
        </div>
      ) : (
        /* Loading state */
        <>
          <LoadingSpinner size={48} />
          <div style={{ textAlign: 'center' }}>
            <p
              style={{
                fontSize: 'var(--font-size-md)',
                fontWeight: 'var(--font-weight-medium)' as never,
                color: 'var(--color-text-primary)',
                marginBottom: 'var(--space-2)',
              }}
            >
              Authenticating...
            </p>
            <p
              style={{
                fontSize: 'var(--font-size-sm)',
                color: 'var(--color-text-tertiary)',
              }}
            >
              Securely completing your sign-in
            </p>
          </div>
        </>
      )}
    </div>
  );
}
