import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

export function ScrollReveal({
  children,
  className = '',
  delayMs = 0,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return (
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      typeof IntersectionObserver === 'undefined'
    );
  });

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const revealIfReached = () => {
      const rect = el.getBoundingClientRect();
      // Reveal if in viewport OR already scrolled past (handles anchor jumps cleanly)
      if (rect.top < window.innerHeight - 24 || rect.bottom <= 0) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (revealIfReached()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    const handleScroll = () => {
      if (revealIfReached()) {
        observer.disconnect();
        window.removeEventListener('scroll', handleScroll);
      }
    };

    observer.observe(el);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [visible]);

  return (
    <div
      ref={ref}
      className={`scroll-reveal ${visible ? 'is-visible' : ''} ${className}`}
      style={{ '--scroll-delay': `${delayMs}ms` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
