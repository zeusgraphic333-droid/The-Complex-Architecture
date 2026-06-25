import { useEffect } from 'react';
import { CinematicHeader } from '../../../components/layout/CinematicHeader';
import { HeroSection } from './HeroSection';
import { PhilosophySection } from './PhilosophySection';
import { ApothecaryGrid } from '../../apothecary/components/ApothecaryGrid';

/**
 * LandingPage — Cinematic intro to Purify Center.
 * Composes WebGL canvas, hero, editorial sections, and apothecary.
 */
export function LandingPage() {

  /* Initialize Lenis smooth scroll */
  useEffect(() => {
    let lenisInstance: { destroy: () => void; raf: (time: number) => void } | null = null;

    (async () => {
      try {
        const LenisModule = await import('lenis');
        const Lenis = (LenisModule as any).default || (LenisModule as any).Lenis;
        lenisInstance = new Lenis({
          lerp: 0.08,
          smoothWheel: true,
        }) as { destroy: () => void; raf: (time: number) => void };

        function raf(time: number) {
          lenisInstance?.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);
      } catch {
        /* Lenis not available — native scroll */
      }
    })();

    return () => { lenisInstance?.destroy(); };
  }, []);

  return (
    <>
      {/* Cinematic Header — fixed, above everything */}
      <CinematicHeader />

      {/* Content layers */}
      <main>
        {/* Hero — full viewport over shader */}
        <HeroSection />

        {/* Philosophy — opaque dark bg */}
        <PhilosophySection />

        {/* Apothecary — dark bg */}
        <ApothecaryGrid />

        {/* Footer */}
        <footer
          style={{
            position: 'relative',
            zIndex: 'var(--z-content)' as unknown as number,
            backgroundColor: 'var(--color-obsidian-950)',
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: 'clamp(3rem, 6vw, 6rem) clamp(1.5rem, 6vw, 8rem)',
          }}
        >
          <div
            style={{
              maxWidth: 'var(--content-max-width)',
              margin: '0 auto',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 'var(--space-6)',
            }}
          >
            <div>
              <span
                style={{
                  fontFamily: 'var(--font-family-display)',
                  fontSize: 'var(--font-size-sm)',
                  fontWeight: 500,
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: 'var(--color-ivory-300)',
                }}
              >
                Purify Center
              </span>
              <p
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-ivory-400)',
                  marginTop: 'var(--space-2)',
                  opacity: 0.6,
                }}
              >
                Clinical-grade mineral analysis and therapeutic formulations.
              </p>
              <p
                style={{
                  fontSize: 'var(--font-size-xs)',
                  color: 'var(--color-clinical-500)',
                  marginTop: 'var(--space-4)',
                  opacity: 0.8,
                  fontWeight: 500,
                  letterSpacing: '0.05em'
                }}
              >
                Creative Direction & UI/UX Architecture: [REDACTED]
              </p>
            </div>

            <div
              style={{
                display: 'flex',
                gap: 'var(--space-8)',
              }}
            >
              {['Privacy', 'Terms', 'Contact'].map((link) => (
                <a
                  key={link}
                  href="#"
                  style={{
                    fontFamily: 'var(--font-family)',
                    fontSize: 'var(--font-size-xs)',
                    fontWeight: 400,
                    color: 'var(--color-ivory-400)',
                    textDecoration: 'none',
                    transition: 'color var(--transition-base)',
                    opacity: 0.6,
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.opacity = '1'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.opacity = '0.6'; }}
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
