import { useEffect, useState } from 'react';

export function useScrollThreshold(threshold: number): boolean {
  const [crossed, setCrossed] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const check = () => {
      rafId = 0;
      const next = (window.scrollY || window.pageYOffset || 0) > threshold;
      setCrossed((prev) => (prev === next ? prev : next));
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(check);
    };

    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, [threshold]);

  return crossed;
}
