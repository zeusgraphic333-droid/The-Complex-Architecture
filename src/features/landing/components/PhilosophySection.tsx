import { useRef, useEffect } from 'react';

/**
 * PhilosophySection — Swiss-style editorial section
 * Rigid grid, macro whitespace, Chiaroscuro lighting.
 */
export function PhilosophySection() {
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
          gsap.utils.toArray<HTMLElement>('.philosophy-block').forEach((block) => {
            gsap.fromTo(
              block,
              { y: 80, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: 'power3.out',
                scrollTrigger: {
                  trigger: block,
                  start: 'top 85%',
                  end: 'top 50%',
                  toggleActions: 'play none none reverse',
                },
              }
            );
          });
        }, sectionRef);
      } catch {
        /* Fallback: make visible */
        sectionRef.current?.querySelectorAll('.philosophy-block').forEach((el) => {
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
        backgroundColor: 'var(--color-obsidian-950)',
        padding: 'clamp(6rem, 12vw, 12rem) clamp(1.5rem, 6vw, 8rem)',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--content-max-width)',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(12, 1fr)',
          gap: 'var(--space-6)',
        }}
      >
        {/* Label */}
        <div
          className="philosophy-block"
          style={{
            gridColumn: '1 / 5',
            opacity: 0,
          }}
        >
          <span
            className="text-label-clinical"
            style={{ color: 'var(--color-clinical-500)' }}
          >
            Our Philosophy
          </span>
        </div>

        {/* Main Statement */}
        <div
          className="philosophy-block"
          style={{
            gridColumn: '5 / 13',
            opacity: 0,
          }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-family-display)',
              fontSize: 'clamp(1.75rem, 3.5vw, 3.5rem)',
              fontWeight: 300,
              lineHeight: 1.15,
              letterSpacing: '-0.02em',
              color: 'var(--color-ivory-100)',
              marginBottom: 'var(--space-10)',
            }}
          >
            We believe in the precision of mineral science — where each element tells a story
            about your cellular health, toxicity burden, and metabolic trajectory.
          </h2>
        </div>

        {/* Divider */}
        <div
          className="philosophy-block"
          style={{
            gridColumn: '1 / 13',
            height: '1px',
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)',
            margin: 'var(--space-12) 0',
            opacity: 0,
          }}
        />

        {/* Three Pillars */}
        {[
          {
            number: '01',
            title: 'Trace Element Analysis',
            description: 'Quantitative assessment of 35+ minerals and toxic metals from a single hair sample, analyzed to sub-ppm resolution.',
          },
          {
            number: '02',
            title: 'Metabolic Typing',
            description: 'Oxidation rate classification, adrenal and thyroid ratio mapping, and personalized supplementation protocols.',
          },
          {
            number: '03',
            title: 'Clinical-Grade Formulations',
            description: 'Compounded serums and mineral complexes, each batch certified for purity and bioavailability.',
          },
        ].map((pillar) => (
          <div
            key={pillar.number}
            className="philosophy-block"
            style={{
              gridColumn: 'span 4',
              padding: 'var(--space-8) 0',
              borderTop: '1px solid rgba(255,255,255,0.08)',
              opacity: 0,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-family-display)',
                fontSize: 'var(--font-size-xs)',
                fontWeight: 500,
                letterSpacing: '0.1em',
                color: 'var(--color-clinical-500)',
                marginBottom: 'var(--space-5)',
                display: 'block',
              }}
            >
              {pillar.number}
            </span>
            <h3
              style={{
                fontFamily: 'var(--font-family-display)',
                fontSize: 'var(--font-size-lg)',
                fontWeight: 500,
                color: 'var(--color-ivory-100)',
                marginBottom: 'var(--space-4)',
                letterSpacing: '-0.01em',
              }}
            >
              {pillar.title}
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-family)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 400,
                lineHeight: 'var(--line-height-relaxed)',
                color: 'var(--color-ivory-400)',
              }}
            >
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
