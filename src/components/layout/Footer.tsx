import React from 'react';
import { ExternalLink, Phone, Mail, MapPin } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { SERVICES_LIST } from '../../data/services';
import { scrollToSection } from '../../utils/scroll';
import { Container } from '../common/Container';
import './Footer.css';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <Container>
        <div className="site-footer__brand-bar">
          <div>
            <div className="site-footer__wordmark">{BUSINESS_INFO.shortName}</div>
            <div className="site-footer__subtitle">{BUSINESS_INFO.subtitle}</div>
          </div>
          <a
            href={BUSINESS_INFO.whichProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="site-footer__which-link"
          >
            <span>Which? Trusted Traders ({BUSINESS_INFO.trust.rating}/5)</span>
            <ExternalLink size={14} strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer__grid">
          <div className="site-footer__col">
            <h3 className="site-footer__heading">Services</h3>
            <ul className="site-footer__list">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="site-footer__link"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection('#services');
                    }}
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Areas</h3>
            <ul className="site-footer__list">
              {BUSINESS_INFO.areas.locations.map((area) => (
                <li key={area.id} className="site-footer__area-item">
                  {area.name}
                  {area.isBase ? ' (NW5 Base)' : ' (to confirm)'}
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__heading">Contact</h3>
            <div className="site-footer__contact-list">
              <div className="site-footer__contact-item">
                <MapPin size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.location}</span>
              </div>
              <a href={BUSINESS_INFO.phoneLandlineHref} className="site-footer__contact-link">
                <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneLandline}</span>
              </a>
              <a href={BUSINESS_INFO.phoneMobileHref} className="site-footer__contact-link">
                <Phone size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.phoneMobile}</span>
              </a>
              <a href={BUSINESS_INFO.emailHref} className="site-footer__contact-link">
                <Mail size={15} strokeWidth={1.6} aria-hidden="true" />
                <span>{BUSINESS_INFO.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <span>
              &copy; {currentYear} {BUSINESS_INFO.name}. All rights reserved.
            </span>
            <span aria-hidden="true">&middot;</span>
            <span>Company Registration No. {BUSINESS_INFO.companyNumber}</span>
          </div>
          <div className="site-footer__legal-note">
            Established {BUSINESS_INFO.established} &middot; {BUSINESS_INFO.location}
          </div>
        </div>
      </Container>
    </footer>
  );
};
