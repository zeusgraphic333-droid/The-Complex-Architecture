import { useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LiquidHeroCanvas } from '../../../components/webgl/LiquidHeroCanvas';

export function HeroSection() {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    (async () => {
      try {
        const gsapModule = await import('gsap');
        const gsap = gsapModule.default || gsapModule.gsap;

        // Canvas handles its own transitions now, so no need for hero-bg fade here.
        ctx = gsap.context(() => {
          gsap.fromTo(
            '.hero-anim',
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.5,
              stagger: 0.1,
              ease: 'power3.out',
              delay: 0.5,
            }
          );
        }, heroRef);
      } catch (e) {
        // Fallback
      }
    })();
    return () => { ctx?.revert(); };
  }, []);

  return (
    <section
      ref={heroRef}
      style={{
        position: 'relative',
        height: '100vh',
        width: '100vw',
        display: 'flex',
        alignItems: 'center',
        backgroundColor: 'var(--color-obsidian-950)',
        overflow: 'hidden',
      }}
    >
      {/* Liquid WebGL Image Sequence */}
      <LiquidHeroCanvas />
      
      {/* Dark gradient overlay for text readability and chiaroscuro emphasis */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to right, rgba(9, 9, 11, 0.95) 0%, rgba(9, 9, 11, 0.5) 50%, rgba(9, 9, 11, 0.1) 100%)',
          zIndex: 1,
        }}
      />

      {/* Content Container */}
      <div 
        style={{
          position: 'relative',
          zIndex: 2,
          padding: '0 clamp(1.5rem, 8vw, 8rem)',
          maxWidth: '800px',
        }}
      >
        <span
          className="hero-anim"
          style={{ 
            fontFamily: 'var(--font-family-body)',
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.35em',
            color: 'var(--color-ivory-300)',
            marginBottom: 'var(--space-6)',
            display: 'block'
          }}
        >
          Architectural Cellular Study
        </span>
        
        <h1
          className="hero-anim"
          style={{
            fontFamily: 'var(--font-family-display)',
            fontSize: 'clamp(3.5rem, 7vw, 7rem)',
            fontWeight: 300,
            lineHeight: 1.05,
            color: 'var(--color-ivory-100)',
            marginBottom: 'var(--space-8)',
          }}
        >
          Precision <span style={{ fontStyle: 'italic' }}>Medicine</span>,<br />
          <span style={{ color: 'var(--color-ivory-300)', fontStyle: 'italic' }}>Purified.</span>
        </h1>
        
        <p
          className="hero-anim"
          style={{
            fontFamily: 'var(--font-family-body)',
            fontSize: '13px',
            letterSpacing: '0.1em',
            color: 'var(--color-ivory-300)',
            maxWidth: '500px',
            lineHeight: '1.8',
            marginBottom: 'var(--space-10)',
            fontWeight: 300,
          }}
        >
          Enter the digital sanctuary. We utilize algorithmic precision to decode your biology and synthesize hyper-personalized formulations.
        </p>
        
        <button
          className="hero-anim"
          onClick={() => navigate('/apothecary')}
          style={{
            fontFamily: 'var(--font-family-body)',
            fontSize: '10px',
            fontWeight: 400,
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--color-obsidian-950)',
            backgroundColor: 'var(--color-ivory-100)',
            border: 'none',
            padding: '16px 48px',
            borderRadius: '0', 
            cursor: 'pointer',
            transition: 'background-color var(--transition-cinematic), color var(--transition-cinematic)',
          }}
          onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-ivory-300)'; e.currentTarget.style.color = 'var(--color-obsidian-950)'; }}
          onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-ivory-100)'; e.currentTarget.style.color = 'var(--color-obsidian-950)'; }}
        >
          Begin Protocol
        </button>
      </div>
    </section>
  );
}
