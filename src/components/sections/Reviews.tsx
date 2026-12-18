import React from 'react';
import { ExternalLink, ShieldCheck, MapPin, UserCheck } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { REVIEW_THEME_CARDS } from '../../data/reviews';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { RatingStars } from '../common/RatingStars';
import { Button } from '../common/Button';
import './Reviews.css';

export const Reviews: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="reviews" className="section reviews-section">
      <Container>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="reviews-layout">
            <aside className="reviews-summary card" aria-label="Which? Trusted Trader rating summary">
              <div className="reviews-summary__badge">
                <ShieldCheck size={16} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.trust.endorsement}</span>
              </div>

              <div className="reviews-summary__score-row">
                <span className="reviews-summary__score">{BUSINESS_INFO.trust.rating}</span>
                <span className="reviews-summary__scale">
                  / {BUSINESS_INFO.trust.ratingScale}
                </span>
              </div>

              <RatingStars rating={4.8} size={18} color="#8A3324" />

              <p className="reviews-summary__count">
                Based on{' '}
                <strong>{BUSINESS_INFO.trust.reviewCount} verified reviews</strong>{' '}
                on Which? Trusted Traders
              </p>

              <div className="reviews-summary__metrics">
                <div className="reviews-metric">
                  <span className="reviews-metric__value">
                    {BUSINESS_INFO.trust.recommendedPercent}
                  </span>
                  <span className="reviews-metric__label">Recommended</span>
                </div>
                <div className="reviews-metric">
                  <span className="reviews-metric__value">
                    {BUSINESS_INFO.trust.customerService}
                  </span>
                  <span className="reviews-metric__label">Customer Service</span>
                </div>
                <div className="reviews-metric">
                  <span className="reviews-metric__value">
                    {BUSINESS_INFO.trust.quality}
                  </span>
                  <span className="reviews-metric__label">Quality</span>
                </div>
              </div>

              <Button
                variant="primary"
                fullWidth
                href={BUSINESS_INFO.whichProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="reviews-summary__cta"
              >
                <span>Read Reviews on Which? Trusted Traders</span>
                <ExternalLink size={15} strokeWidth={1.6} aria-hidden="true" />
              </Button>
            </aside>

            <div className="reviews-themes">
              <SectionHeading
                eyebrow="Verified Customer Feedback"
                title="Trusted by customers across North London."
                subtitle="Summaries of recurring themes reported by homeowners on our Which? Trusted Traders profile."
              />

              <div className="reviews-rows">
                {REVIEW_THEME_CARDS.map((row) => (
                  <article key={row.id} className="review-row">
                    <div className="review-row__num">{row.number}</div>
                    <div className="review-row__body">
                      <div className="review-row__top">
                        <span className="review-row__tag">{row.tag}</span>
                        <RatingStars rating={5} size={14} color="#8A3324" />
                      </div>
                      <h3 className="review-row__title">{row.title}</h3>
                      <p className="review-row__summary">{row.summary}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          <div className="reviews-trust-bar" role="region" aria-label="Endorsement highlights">
            <div className="reviews-trust-bar__item">
              <ShieldCheck size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Endorsed since 2013</span>
            </div>
            <div className="reviews-trust-bar__item">
              <MapPin size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Kentish Town, North London</span>
            </div>
            <div className="reviews-trust-bar__item">
              <UserCheck size={16} strokeWidth={1.6} aria-hidden="true" />
              <span>Adrian personally oversees every job</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
