import React, { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { HOW_IT_WORKS_STAGES } from '../../data/business';
import hero3 from '../../assets/images/hero/hero-3-period-interior.jpg';
import hero5 from '../../assets/images/hero/hero-5-traditional-exterior.jpg';
import whyTownhouse from '../../assets/images/why/why-townhouse.jpg';
import gallery6 from '../../assets/images/gallery/gallery-6-carpentry-joinery.jpg';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './HowItWorks.css';

const STAGE_IMAGES = [
  {
    src: hero5,
    alt: 'Traditional London period property exterior for initial building enquiry',
    objectPosition: 'center center',
  },
  {
    src: whyTownhouse,
    alt: 'Victorian North London terraced houses during an on-site visit and quote assessment',
    objectPosition: 'center center',
  },
  {
    src: gallery6,
    alt: 'Traditional joinery tools and materials prepared when agreeing project scope',
    objectPosition: 'center center',
  },
  {
    src: hero3,
    alt: 'Finished, tidy period living room interior ready for handover',
    objectPosition: 'center center',
  },
];

export const HowItWorks: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [manualLock, setManualLock] = useState(false);
  const stepRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const handleScroll = () => {
      if (manualLock) return;
      const viewportTrigger = window.innerHeight * 0.44;
      let nextActive = 0;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportTrigger) {
          nextActive = idx;
        }
      });

      setActiveIndex(nextActive);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [manualLock]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    setManualLock(true);
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => {
      setManualLock(false);
    }, 1200);
  };

  const progressPercent = (activeIndex / (HOW_IT_WORKS_STAGES.length - 1)) * 100;

  return (
    <section id="process" className="section how-it-works">
      <Container>
        <SectionHeading
          eyebrow="How We Work"
          title="A straightforward approach to every project."
          subtitle="Clear steps from your first phone call or message to a tidy, well-finished handover."
        />

        <div className="journey-layout">
          {/* Left Sticky Crossfading Image Panel */}
          <div className="journey-media-col">
            <div className="journey-media-sticky">
              <div className="journey-image-frame">
                {STAGE_IMAGES.map((img, idx) => (
                  <img
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    decoding="async"
                    className={`journey-image ${idx === activeIndex ? 'is-active' : ''}`}
                    style={{ objectPosition: img.objectPosition }}
                  />
                ))}
              </div>
              <div className="journey-progress-meta">
                <span className="journey-progress-step">
                  Step {activeIndex + 1} of {HOW_IT_WORKS_STAGES.length}
                </span>
                <span className="journey-progress-name">
                  {HOW_IT_WORKS_STAGES[activeIndex]?.title}
                </span>
              </div>
            </div>
          </div>

          {/* Right Vertical Timeline */}
          <div className="journey-timeline" role="list" aria-label="Project stages">
            <div className="journey-track" aria-hidden="true">
              <div
                className="journey-track__fill"
                style={{ height: `${progressPercent}%` }}
              />
            </div>

            {HOW_IT_WORKS_STAGES.map((stage, idx) => {
              const isActive = idx === activeIndex;
              const isPassed = idx <= activeIndex;

              return (
                <button
                  key={stage.step}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  type="button"
                  role="listitem"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => handleSelectStep(idx)}
                  className={`journey-step ${isActive ? 'is-active' : ''} ${
                    isPassed ? 'is-passed' : ''
                  }`}
                >
                  <span className="journey-step__num">{stage.step}</span>
                  <div className="journey-step__content">
                    <h3 className="journey-step__title">{stage.title}</h3>
                    <p className="journey-step__desc">{stage.description}</p>
                    <ul className="journey-step__tags">
                      {stage.tags.map((tag) => (
                        <li key={tag}>
                          <Check size={12} strokeWidth={2} aria-hidden="true" />
                          <span>{tag}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
