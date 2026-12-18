import React from 'react';
import { ArrowUp } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import './ScrollToTop.css';

export const ScrollToTop: React.FC = () => {
  const scrollY = useScrollPosition();
  const visible = scrollY > 640;

  if (!visible) return null;

  return (
    <button
      type="button"
      className="scroll-top-btn"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
    >
      <ArrowUp size={18} strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
};
