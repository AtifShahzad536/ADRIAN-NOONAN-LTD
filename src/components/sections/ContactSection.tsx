import React from 'react';
import { Phone, Smartphone, Mail, ExternalLink, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { QuoteForm } from '../forms/QuoteForm';
import './ContactSection.css';

const WHAT_HAPPENS_NEXT = [
  'Adrian reviews your enquiry and any attached photographs.',
  'We arrange a convenient time for an on-site visit in North London.',
  'You receive a clear, written costing before any work begins.',
];

export const ContactSection: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="contact" className="section section--white contact-section">
      <Container>
        <div ref={ref} className={`contact-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <div className="contact-info">
            <SectionHeading
              eyebrow="Get a Quote"
              title="Speak with Adrian about your property."
              subtitle="Planning a refurbishment, extension or exterior repair in Kentish Town or nearby North London? Send your details or call directly."
            />

            <div className="contact-details">
              <a href={BUSINESS_INFO.phoneLandlineHref} className="contact-detail-card card">
                <Phone size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Telephone</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.phoneLandline}</span>
                </div>
              </a>

              <a href={BUSINESS_INFO.phoneMobileHref} className="contact-detail-card card">
                <Smartphone size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Mobile</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.phoneMobile}</span>
                </div>
              </a>

              <a href={BUSINESS_INFO.emailHref} className="contact-detail-card card">
                <Mail size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Email</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.email}</span>
                </div>
              </a>

              <div className="contact-detail-card card">
                <MapPin size={17} strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <span className="contact-detail-card__label">Base</span>
                  <span className="contact-detail-card__value">{BUSINESS_INFO.location}</span>
                </div>
              </div>
            </div>

            <div className="contact-next">
              <h3 className="contact-next__heading">What happens next</h3>
              <ol className="contact-next__list">
                {WHAT_HAPPENS_NEXT.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>

            <div className="contact-extra">
              <a
                href={BUSINESS_INFO.whichProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-which-link"
              >
                <span>View verified profile on Which? Trusted Traders</span>
                <ExternalLink size={14} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-form-col">
            <QuoteForm />
          </div>
        </div>
      </Container>
    </section>
  );
};
