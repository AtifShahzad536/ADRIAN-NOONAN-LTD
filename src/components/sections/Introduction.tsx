import React from 'react';
import { Phone, ArrowRight, Check } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { SERVICE_IMAGES } from '../../data/images';
import { scrollToSection } from '../../utils/scroll';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { ImageFrame } from '../common/ImageFrame';
import './Introduction.css';

const INTRO_HIGHLIGHTS = [
  'Victorian terrace houses and period property care',
  'Small, experienced team overseen personally by Adrian',
  'Clear written costings before work begins',
  'Tidy daily housekeeping and respectful site conduct',
];

export const Introduction: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="introduction" className="section section--cream introduction">
      <Container>
        <div ref={ref} className={`introduction__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="introduction__content">
            <span className="eyebrow">Kentish Town, North London NW5</span>
            <h1 className="introduction__title">
              Trusted building and refurbishment in North London.
            </h1>

            <p className="lead-text introduction__lead">
              Adrian Noonan Ltd has been serving homeowners across Kentish Town and surrounding
              North London since {BUSINESS_INFO.established}. We undertake full property
              refurbishments, extensions, lime mortar repointing, plastering, painting, roofing and
              traditional timber joinery with a small, skilled team.
            </p>

            <ul className="introduction__checklist">
              {INTRO_HIGHLIGHTS.map((item) => (
                <li key={item} className="introduction__checklist-item">
                  <Check size={16} strokeWidth={1.75} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="introduction__actions">
              <Button variant="primary" size="lg" href={BUSINESS_INFO.phoneLandlineHref}>
                <Phone size={16} strokeWidth={1.75} aria-hidden="true" />
                <span>Call {BUSINESS_INFO.phoneLandline}</span>
              </Button>
              <Button
                variant="secondary"
                size="lg"
                href="#contact"
                onClick={(e: React.MouseEvent<HTMLAnchorElement>) => {
                  e.preventDefault();
                  scrollToSection('#contact');
                }}
              >
                <span>Get a Quote</span>
                <ArrowRight size={16} strokeWidth={1.75} aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="introduction__media">
            <ImageFrame
              src={SERVICE_IMAGES.refurbishment.src}
              alt={SERVICE_IMAGES.refurbishment.alt}
              objectPosition={SERVICE_IMAGES.refurbishment.objectPosition}
              aspectRatio="4 / 5"
              eager
              className="introduction__frame"
            />
          </div>
        </div>
      </Container>
    </section>
  );
};
