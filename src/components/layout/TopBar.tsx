import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import { Container } from '../common/Container';
import './TopBar.css';

export const TopBar: React.FC = () => {
  return (
    <div className="top-bar">
      <Container className="top-bar__inner">
        <div className="top-bar__item">
          <MapPin size={13} strokeWidth={1.75} aria-hidden="true" />
          <span>{BUSINESS_INFO.shortLocation}</span>
        </div>

        <div className="top-bar__contacts">
          <a href={BUSINESS_INFO.phoneLandlineHref} className="top-bar__link">
            <Phone size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{BUSINESS_INFO.phoneLandline}</span>
          </a>
          <span className="top-bar__sep" aria-hidden="true" />
          <a href={BUSINESS_INFO.emailHref} className="top-bar__link">
            <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
            <span>{BUSINESS_INFO.email}</span>
          </a>
        </div>
      </Container>
    </div>
  );
};
