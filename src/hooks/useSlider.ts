import { useCallback, useEffect, useRef, useState } from 'react';

interface UseSliderOptions {
  total: number;
  intervalMs?: number;
  isInView?: boolean;
}

export function useSlider({ total, intervalMs = 5600, isInView = true }: UseSliderOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isTabHidden, setIsTabHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    const onVisibility = () => setIsTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const next = useCallback(() => {
    setActiveIndex((prev) => {
      setPrevIndex(prev);
      return (prev + 1) % total;
    });
  }, [total]);

  const prev = useCallback(() => {
    setActiveIndex((prevIdx) => {
      setPrevIndex(prevIdx);
      return (prevIdx - 1 + total) % total;
    });
  }, [total]);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < total && index !== activeIndex) {
        setPrevIndex(activeIndex);
        setActiveIndex(index);
      }
    },
    [activeIndex, total]
  );

  useEffect(() => {
    if (isPaused || isTabHidden || !isInView || total <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(next, intervalMs);
    return () => window.clearInterval(timer);
  }, [isPaused, isTabHidden, isInView, intervalMs, next, total]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  return {
    activeIndex,
    prevIndex,
    isPaused,
    setIsPaused,
    next,
    prev,
    goTo,
    onTouchStart,
    onTouchEnd,
  };
}
