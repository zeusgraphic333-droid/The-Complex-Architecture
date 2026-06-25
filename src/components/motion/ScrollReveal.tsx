import { useRef, useEffect, type ReactNode, type CSSProperties } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  from?: CSSProperties;
  to?: CSSProperties;
  duration?: number;
  delay?: number;
  start?: string;
  className?: string;
  style?: CSSProperties;
}

/**
 * ScrollReveal — Reusable GSAP ScrollTrigger wrapper.
 * Animates children into view when they enter the viewport.
 */
export function ScrollReveal({
  children,
  from = { y: 60, opacity: 0 },
  to = { y: 0, opacity: 1 },
  duration = 1.0,
  delay = 0,
  start = 'top 85%',
  className = '',
  style = {},
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ctx: { revert: () => void } | null = null;

    (async () => {
      try {
        const gsapModule = await import('gsap');
        const gsap = gsapModule.default || gsapModule.gsap;
        const { ScrollTrigger } = await import('gsap/ScrollTrigger');
        gsap.registerPlugin(ScrollTrigger);

        if (!ref.current) return;

        ctx = gsap.context(() => {
          gsap.fromTo(ref.current, from as gsap.TweenVars, {
            ...to as gsap.TweenVars,
            duration,
            delay,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ref.current,
              start,
              toggleActions: 'play none none reverse',
            },
          });
        }, ref);
      } catch {
        /* GSAP unavailable — show content immediately */
        if (ref.current) {
          ref.current.style.opacity = '1';
        }
      }
    })();

    return () => { ctx?.revert(); };
  }, [from, to, duration, delay, start]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0, ...style }}>
      {children}
    </div>
  );
}
