import React, { useState } from 'react';
import { Phone } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import hero1 from '../../assets/images/hero/hero-1-victorian-terrace.jpg';
import hero2 from '../../assets/images/hero/hero-2-brickwork.jpg';
import hero5 from '../../assets/images/hero/hero-5-traditional-exterior.jpg';
import whyTownhouse from '../../assets/images/why/why-townhouse.jpg';
import svcExtensions from '../../assets/images/services/service-extensions.jpg';
import svcRoofing from '../../assets/images/services/service-roofing-carpentry.jpg';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import './AreasCovered.css';

const STOP_IMAGES: Record<string, string> = {
  'kentish-town': hero1,
  'dartmouth-park': hero5,
  'tufnell-park': svcExtensions,
  'camden': hero2,
  'hampstead': whyTownhouse,
  'highgate': svcRoofing,
};

export const AreasCovered: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('kentish-town');
  const { ref, isVisible } = useReveal();

  return (
    <section id="areas" className="areas-journey-section">
      <img
        src={hero1}
        alt="Victorian terraced street in North London"
        loading="lazy"
        decoding="async"
        className="areas-journey-bg"
      />
      <div className="areas-journey-scrim" aria-hidden="true" />

      <Container className="areas-journey-container">
        <div ref={ref} className={`areas-journey-inner reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="areas-journey-header">
            <span className="areas-journey-eyebrow">Areas We Cover</span>
            <h2 className="areas-journey-title">
              One local team, across North London streets.
            </h2>
            <p className="areas-journey-subtitle">
              Based in Kentish Town NW5, working locally so Adrian can visit promptly and oversee
              work personally.
            </p>
          </div>

          <div className="street-route" role="region" aria-label="North London street route">
            <div className="street-route__line" aria-hidden="true" />

            <div className="street-route__stops">
              {BUSINESS_INFO.areas.locations.map((loc, idx) => {
                const isActive = activeId === loc.id;
                const alignClass =
                  idx === 0
                    ? 'street-stop--align-left'
                    : idx === BUSINESS_INFO.areas.locations.length - 1
                    ? 'street-stop--align-right'
                    : '';

                return (
                  <div
                    key={loc.id}
                    className={`street-stop ${loc.isBase ? 'street-stop--base' : ''} ${
                      isActive ? 'is-active' : ''
                    } ${alignClass}`}
                    onMouseEnter={() => setActiveId(loc.id)}
                  >
                    {/* Expanded photo preview card above stop on desktop / inline on mobile */}
                    <div className="street-stop__card" aria-hidden={!isActive}>
                      <img
                        src={STOP_IMAGES[loc.id] || hero1}
                        alt={`${loc.name} — ${loc.subtitle}`}
                        loading="lazy"
                        decoding="async"
                        className="street-stop__card-img"
                      />
                      <div className="street-stop__card-body">
                        <span className="street-stop__card-title">{loc.name}</span>
                        <p className="street-stop__card-caption">{loc.caption}</p>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="street-stop__btn"
                      onClick={() => setActiveId(loc.id)}
                      aria-expanded={isActive}
                    >
                      <span className="street-stop__dot" aria-hidden="true" />
                      <span className="street-stop__meta">
                        <span className="street-stop__name">
                          {loc.name}
                          {loc.isBase && <span className="street-stop__base-tag">Base</span>}
                        </span>
                        <span className="street-stop__sub">{loc.subtitle}</span>
                      </span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="areas-journey-footer">
            <p className="areas-journey-note">{BUSINESS_INFO.areas.note}</p>
            <div className="areas-journey-cta">
              <span className="areas-journey-cta__label">Not sure about your street?</span>
              <Button variant="primary" href={BUSINESS_INFO.phoneLandlineHref} className="areas-journey-cta__btn">
                <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
                <span>Call Adrian &middot; {BUSINESS_INFO.phoneLandline}</span>
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
