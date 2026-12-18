import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_IMAGES } from '../../data/images';
import { useSlider } from '../../hooks/useSlider';
import './HeroSlider.css';

export const HeroSlider: React.FC = () => {
  const {
    activeIndex,
    prevIndex,
    setIsPaused,
    next,
    prev,
    goTo,
    onTouchStart,
    onTouchEnd,
  } = useSlider({ total: HERO_IMAGES.length, intervalMs: 5800 });

  const activeCaption = HERO_IMAGES[activeIndex]?.caption;

  return (
    <section
      className="hero-slider"
      aria-label="Architectural photography showcase"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="hero-slider__track">
        {HERO_IMAGES.map((image, index) => {
          const isActive = index === activeIndex;
          const isPrev = index === prevIndex && index !== activeIndex;
          return (
            <div
              key={image.src}
              className={`hero-slider__slide ${isActive ? 'is-active' : ''} ${
                isPrev ? 'is-prev' : ''
              }`}
              aria-hidden={!isActive}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={index === 0 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: image.objectPosition || 'center center' }}
              />
            </div>
          );
        })}
      </div>

      {activeCaption && (
        <div
          key={activeIndex}
          className="hero-slider__notch"
          aria-live="polite"
        >
          <span className="hero-slider__notch-dot" aria-hidden="true" />
          <span className="hero-slider__notch-text">{activeCaption}</span>
        </div>
      )}

      <button
        type="button"
        className="hero-slider__control hero-slider__control--prev"
        onClick={prev}
        aria-label="Previous photograph"
      >
        <ChevronLeft size={22} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <button
        type="button"
        className="hero-slider__control hero-slider__control--next"
        onClick={next}
        aria-label="Next photograph"
      >
        <ChevronRight size={22} strokeWidth={1.6} aria-hidden="true" />
      </button>

      <div className="hero-slider__indicators" role="tablist" aria-label="Slide indicators">
        {HERO_IMAGES.map((_, index) => (
          <button
            key={index}
            type="button"
            role="tab"
            aria-selected={index === activeIndex}
            aria-label={`View photograph ${index + 1} of ${HERO_IMAGES.length}`}
            className={`hero-slider__indicator ${index === activeIndex ? 'is-active' : ''}`}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </section>
  );
};
