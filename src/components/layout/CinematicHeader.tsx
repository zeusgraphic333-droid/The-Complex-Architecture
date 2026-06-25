import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../features/auth/hooks/useAuth';

const NAV_ITEMS = [
  { label: 'Portal', href: '/portal' },
  { label: 'Analysis', href: '/portal/htma' },
  { label: 'Apothecary', href: '/apothecary' },
] as const;

export function CinematicHeader() {
  const [scrolled, setScrolled] = useState(false);
  const { session, profile } = useAuth();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLanding = location.pathname === '/';

  return (
    <header
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 'var(--z-header)' as unknown as number,
        height: 'var(--header-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(1.5rem, 4vw, 4rem)',
        transition: 'all var(--transition-cinematic)',
        backdropFilter: scrolled ? 'blur(24px) saturate(1.3)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(24px) saturate(1.3)' : 'none',
        backgroundColor: scrolled
          ? 'rgba(5, 10, 16, 0.85)'
          : 'transparent',
        borderBottom: scrolled
          ? '1px solid rgba(255, 255, 255, 0.06)'
          : '1px solid transparent',
      }}
    >
      {/* Logotype */}
      <Link
        to="/"
        style={{
          fontFamily: 'var(--font-family-display)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 500,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: isLanding || scrolled ? 'var(--color-ivory-100)' : 'var(--color-text-primary)',
          textDecoration: 'none',
          transition: 'color var(--transition-base)',
        }}
      >
        Purify Center
      </Link>

      {/* Navigation */}
      <nav
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-8)',
        }}
      >
        {NAV_ITEMS.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            style={{
              fontFamily: 'var(--font-family)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: location.pathname === item.href
                ? 'var(--color-clinical-400)'
                : isLanding || scrolled
                  ? 'var(--color-ivory-400)'
                  : 'var(--color-text-secondary)',
              textDecoration: 'none',
              transition: 'color var(--transition-base)',
              position: 'relative',
            }}
          >
            {item.label}
          </Link>
        ))}

        {/* Auth CTA */}
        {session ? (
          <Link
            to="/portal/profile"
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-clinical-500)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontFamily: 'var(--font-family-display)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'transform var(--transition-base)',
            }}
          >
            {profile?.full_name?.charAt(0)?.toUpperCase() || 'P'}
          </Link>
        ) : (
          <Link
            to="/login"
            style={{
              fontFamily: 'var(--font-family)',
              fontSize: 'var(--font-size-xs)',
              fontWeight: 500,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              color: 'var(--color-obsidian-900)',
              backgroundColor: 'var(--color-ivory-100)',
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              textDecoration: 'none',
              transition: 'all var(--transition-base)',
            }}
          >
            Enter
          </Link>
        )}
      </nav>
    </header>
  );
}
