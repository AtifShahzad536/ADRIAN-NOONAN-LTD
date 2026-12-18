import React from 'react';
import { Star, MessageSquareQuote, ThumbsUp, MapPin, Calendar } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { Container } from '../common/Container';
import './TrustStrip.css';

export const TrustStrip: React.FC = () => {
  const items = [
    {
      icon: Star,
      value: `${BUSINESS_INFO.trust.rating} / ${BUSINESS_INFO.trust.ratingScale}`,
      label: 'Which? Trusted Trader',
      href: BUSINESS_INFO.whichProfileUrl,
    },
    {
      icon: MessageSquareQuote,
      value: `${BUSINESS_INFO.trust.reviewCount} reviews`,
      label: 'Verified customer score',
    },
    {
      icon: ThumbsUp,
      value: `${BUSINESS_INFO.trust.recommendedPercent} recommended`,
      label: 'By Which? reviewers',
    },
    {
      icon: MapPin,
      value: 'Kentish Town',
      label: 'North London NW5',
    },
    {
      icon: Calendar,
      value: `Since ${BUSINESS_INFO.established}`,
      label: 'Established contractor',
    },
  ];

  return (
    <section className="trust-band" aria-label="Verified company credentials">
      <Container>
        <div className="trust-strip">
          {items.map((item) => {
            const Icon = item.icon;
            const inner = (
              <>
                <Icon size={17} strokeWidth={1.5} className="trust-strip__icon" aria-hidden="true" />
                <div className="trust-strip__text">
                  <span className="trust-strip__value">{item.value}</span>
                  <span className="trust-strip__label">{item.label}</span>
                </div>
              </>
            );

            return item.href ? (
              <a
                key={item.value}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="trust-strip__item trust-strip__item--link"
              >
                {inner}
              </a>
            ) : (
              <div key={item.value} className="trust-strip__item">
                {inner}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
