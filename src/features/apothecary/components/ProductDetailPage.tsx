import { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';

import products from '../../../data/products.json';

export function ProductDetailPage() {
  const { productId } = useParams();
  const product: any = products.find((p: any) => p.id === productId) || products[0];
  
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;
    (async () => {
      try {
        const gsapModule = await import('gsap');
        const gsap = gsapModule.default || gsapModule.gsap;
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          /* Entrance Stagger */
          gsap.fromTo(
            '.pdp-anim',
            { y: 60, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.1,
              ease: 'power4.out',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top 90%',
              }
            }
          );
        }, containerRef);
      } catch (err) {
        console.warn('GSAP loading failed', err);
      }
    })();

    // Scroll to top on mount for lenis sync
    window.scrollTo(0, 0);

    return () => { ctx?.revert(); };
  }, [productId]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'relative',
        zIndex: 'var(--z-content)',
        backgroundColor: 'var(--color-obsidian-900)',
        minHeight: '100vh',
        padding: 'clamp(6rem, 10vw, 10rem) clamp(1.5rem, 6vw, 8rem)',
        color: 'var(--color-ivory-100)',
      }}
    >
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        
        {/* Navigation & Breadcrumbs */}
        <div className="pdp-anim" style={{ marginBottom: 'var(--space-8)' }}>
          <Link 
            to="/apothecary" 
            style={{ 
              color: 'var(--color-clinical-500)', 
              textDecoration: 'none', 
              fontFamily: 'var(--font-family-mono)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase'
            }}
          >
            ← Back to Grid
          </Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'var(--space-10)' }}>
          
          {/* Text Information Column */}
          <div style={{ order: 2 }}>
            <span className="pdp-anim text-label-clinical" style={{ color: 'var(--color-clinical-500)', display: 'block', marginBottom: 'var(--space-4)' }}>
              {product.category}
            </span>
            <h1 className="pdp-anim" style={{ fontFamily: 'var(--font-family-display)', fontSize: 'clamp(2.5rem, 5vw, 4rem)', fontWeight: 300, lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: 'var(--space-6)' }}>
              {product.name}
            </h1>
            <p className="pdp-anim" style={{ fontSize: 'var(--font-size-md)', color: 'var(--color-ivory-300)', lineHeight: 'var(--line-height-relaxed)', marginBottom: 'var(--space-8)', maxWidth: '480px' }}>
              {product.description}
            </p>
            
            <div className="pdp-anim" style={{ marginBottom: 'var(--space-8)' }}>
              <span style={{ fontFamily: 'var(--font-family-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 'var(--space-3)' }}>
                Active Constituents
              </span>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, marginBottom: 'var(--space-6)' }}>
                {product.ingredients.map((ing: string, i: number) => (
                  <li key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', padding: 'var(--space-3) 0', fontFamily: 'var(--font-family-mono)', fontSize: '13px', color: 'var(--color-ivory-200)' }}>
                    {ing}
                  </li>
                ))}
              </ul>
              
              <span style={{ fontFamily: 'var(--font-family-mono)', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', display: 'block', marginBottom: 'var(--space-3)' }}>
                Cellular Impact
              </span>
              <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-clinical-400)', lineHeight: 'var(--line-height-relaxed)' }}>
                {product.cellularImpact}
              </p>
            </div>

            <div className="pdp-anim" style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-6)' }}>
              <span style={{ fontFamily: 'var(--font-family-display)', fontSize: '2rem', fontWeight: 500 }}>
                ${product.price}
              </span>
              <button
                style={{
                  fontFamily: 'var(--font-family)',
                  fontSize: '12px',
                  fontWeight: 500,
                  letterSpacing: '0.1em',
                  textTransform: 'uppercase',
                  color: 'var(--color-obsidian-900)',
                  backgroundColor: 'var(--color-clinical-500)',
                  border: 'none',
                  padding: '16px 32px',
                  borderRadius: 'var(--radius-full)',
                  cursor: 'pointer',
                  transition: 'background-color var(--transition-cinematic)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-clinical-400)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--color-clinical-500)'; }}
              >
                Add to Protocol
              </button>
            </div>
          </div>

          {/* Masonry Image Gallery */}
          <div style={{ order: 1 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              {product.images.map((img: string, i: number) => (
                <div key={i} className="pdp-anim" style={{ width: '100%', aspectRatio: i === 0 ? '4/5' : '16/9', overflow: 'hidden', backgroundColor: '#000' }}>
                  <img src={img} alt={`Asset ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.85 }} />
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
