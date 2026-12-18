import React from 'react';
import { WHY_CHOOSE_REASONS } from '../../data/business';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './WhyChooseUs.css';

export const WhyChooseUs: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="why-choose" className="section section--navy why-choose">
      <Container>
        <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''}`}>
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Personal accountability and respect for period homes."
            subtitle="Working in occupied North London homes requires dependable tradespeople, clear communication and tidy daily habits."
            light
          />

          <div className="why-choose__columns">
            {WHY_CHOOSE_REASONS.map((reason) => (
              <article key={reason.number} className="why-choose__col">
                <span className="why-choose__numeral serif-numeral">{reason.number}</span>
                <h3 className="why-choose__title">{reason.title}</h3>
                <p className="why-choose__desc">{reason.description}</p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
