import React from 'react';
import { Phone, MessageCircle, FileText } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { scrollToSection } from '../../utils/scroll';
import './MobileBottomBar.css';

export const MobileBottomBar: React.FC = () => {
  return (
    <div className="mobile-bottom-bar" role="region" aria-label="Quick contact actions">
      <a
        href={BUSINESS_INFO.phoneLandlineHref}
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--call"
      >
        <Phone size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Call</span>
      </a>
      <a
        href="#contact"
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--whatsapp"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('#contact');
        }}
      >
        <MessageCircle size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>WhatsApp</span>
      </a>
      <a
        href="#contact"
        className="mobile-bottom-bar__btn mobile-bottom-bar__btn--quote"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('#contact');
        }}
      >
        <FileText size={15} strokeWidth={1.75} aria-hidden="true" />
        <span>Get a Quote</span>
      </a>
    </div>
  );
};
