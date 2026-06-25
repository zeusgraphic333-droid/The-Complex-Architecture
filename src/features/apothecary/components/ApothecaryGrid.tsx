import { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import products from '../../../data/products.json';

function InteractiveProductImage({ mainImage, subImages }: { mainImage: string, subImages: string[] }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isHovering) {
      // Start the automated flipbook cycle
      interval = setInterval(() => {
        setActiveIndex((current) => (current + 1) % subImages.length);
      }, 900); // Slow, elegant crossfade timing
    } else {
      setActiveIndex(-1); // Revert to main image
    }
    return () => clearInterval(interval);
  }, [isHovering, subImages.length]);

  return (
    <div
      className="serum-image-wrapper"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      style={{
        position: 'absolute',
        top: '-20px',
        bottom: '-20px',
        left: 0,
        right: 0,
        backgroundColor: '#000000',
        cursor: 'pointer',
      }}
    >
      <img
        src={mainImage}
        alt="Main product view"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          opacity: activeIndex === -1 ? 1 : 0,
          transition: 'opacity 0.8s ease-in-out',
        }}
      />
      {subImages.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`Product angle ${i + 1}`}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: i === activeIndex ? 1 : 0,
            transition: 'opacity 0.8s ease-in-out',
            transform: isHovering ? 'scale(1.02)' : 'scale(1)',
            transitionProperty: 'opacity, transform',
            transitionDuration: '0.8s, 5s',
          }}
        />
      ))}
      
      {/* Cinematic Progress Indicators */}
      <div 
        style={{
          position: 'absolute',
          bottom: '24px',
          left: '24px',
          right: '24px',
          display: 'flex',
          gap: '6px',
          opacity: isHovering ? 1 : 0,
          transition: 'opacity 0.5s ease',
          zIndex: 10
        }}
      >
        {subImages.map((_, i) => (
          <div 
            key={i}
            style={{
              flex: 1,
              height: '1px',
              backgroundColor: i === activeIndex ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.15)',
              transition: 'background-color 0.8s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
}

/**
 * ApothecaryGrid — Luxury product display.
 * High-fashion digital boutique.
 */
export function ApothecaryGrid() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    (async () => {
      try {
        const gsapModule = await import('gsap');
        const gsap = gsapModule.default || gsapModule.gsap;
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        ctx = gsap.context(() => {
          gsap.utils.toArray<HTMLElement>('.serum-card').forEach((card, i) => {
            gsap.fromTo(
              card,
              { y: 80, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 2.5,
                delay: i * 0.15,
                ease: 'power4.out',
                scrollTrigger: {
                  trigger: card,
                  start: 'top 85%',
                  toggleActions: 'play none none reverse',
                },
              }
            );

            const imageWrapper = card.querySelector('.serum-image-wrapper');
            if (imageWrapper) {
              gsap.fromTo(
                imageWrapper,
                { y: -20 },
                {
                  y: 20,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: card,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 1,
                  },
                }
              );
            }
          });
        }, sectionRef);
      } catch {
        sectionRef.current?.querySelectorAll('.serum-card').forEach((el) => {
          (el as HTMLElement).style.opacity = '1';
        });
      }
    })();

    return () => { ctx?.revert(); };
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{
        position: 'relative',
        zIndex: 'var(--z-content)' as unknown as number,
        backgroundColor: '#000000', // Absolute dark void
        padding: 'clamp(8rem, 15vw, 15rem) clamp(2rem, 8vw, 10rem)',
      }}
    >
      <div style={{ maxWidth: 'var(--content-max-width)', margin: '0 auto' }}>
        {/* Section Header with Macro-Whitespace */}
        <div style={{ marginBottom: 'clamp(8rem, 15vw, 15rem)', maxWidth: '800px' }}>
          <span
            style={{
              fontFamily: 'var(--font-family-body)',
              fontSize: '11px',
              fontWeight: 400,
              letterSpacing: '0.35em',
              textTransform: 'uppercase',
              color: 'var(--color-ivory-400)',
              display: 'block',
              marginBottom: 'var(--space-8)',
              opacity: 0.6,
            }}
          >
            The Apothecary
          </span>
          <h2
            style={{
              fontFamily: 'var(--font-family-display)',
              fontSize: 'clamp(2.5rem, 5vw, 4.5rem)',
              fontWeight: 300,
              lineHeight: 1.1,
              color: 'var(--color-ivory-100)',
              marginBottom: 'var(--space-8)',
            }}
          >
            Algorithmic Formulations
          </h2>
          <p
            style={{
              fontFamily: 'var(--font-family-body)',
              fontSize: '12px',
              letterSpacing: '0.15em',
              fontWeight: 300,
              color: 'var(--color-ivory-300)',
              lineHeight: 2.0,
              maxWidth: '500px',
              opacity: 0.7,
            }}
          >
            Each artifact is synthesized based on strict cellular metrics.
            Pharmaceutical-grade purity. Engineered for complete synthesis.
          </p>
        </div>

        {/* Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))',
            columnGap: 'clamp(3rem, 6vw, 6rem)',
            rowGap: 'clamp(8rem, 12vw, 12rem)',
          }}
        >
          {products.map((product: any) => (
            <Link
              to={`/apothecary/${product.id}`}
              key={product.id}
              className="serum-card"
              style={{
                opacity: 0,
                cursor: 'pointer',
                textDecoration: 'none',
                display: 'block',
                backgroundColor: 'transparent',
              }}
            >
              {/* Product image area - 4:5 editorial portrait aspect ratio */}
              <div
                style={{
                  aspectRatio: '4/5',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  overflow: 'hidden',
                  backgroundColor: '#050505',
                }}
              >
                <InteractiveProductImage mainImage={product.mainImage} subImages={product.subImages} />
              </div>

              {/* Card body - Maximal Negative Space */}
              <div style={{ paddingTop: 'var(--space-8)' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-family-display)',
                    fontSize: '32px',
                    fontWeight: 300,
                    color: 'var(--color-ivory-100)',
                    marginBottom: 'var(--space-6)',
                    lineHeight: 1.2,
                  }}
                >
                  {product.title}
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-family-body)',
                    fontSize: '12px',
                    fontWeight: 300,
                    color: 'var(--color-ivory-400)',
                    lineHeight: 2.0,
                    letterSpacing: '0.15em',
                    marginBottom: 'var(--space-12)',
                    opacity: 0.8,
                    maxWidth: '90%',
                  }}
                >
                  {product.description}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-family-body)',
                      fontSize: '11px',
                      fontWeight: 400,
                      color: 'var(--color-ivory-100)',
                      letterSpacing: '0.3em',
                    }}
                  >
                    {product.price}
                  </span>
                  <button
                    style={{
                      fontFamily: 'var(--font-family-body)',
                      fontSize: '10px',
                      fontWeight: 500,
                      letterSpacing: '0.25em',
                      textTransform: 'uppercase',
                      color: 'var(--color-ivory-100)',
                      border: 'none',
                      backgroundColor: 'transparent',
                      padding: 0,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      transition: 'opacity var(--transition-cinematic)',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.opacity = '0.6'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.opacity = '1'; }}
                  >
                    Acquire 
                    <span style={{ fontSize: '14px', fontWeight: 300 }}>→</span>
                  </button>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
