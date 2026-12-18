import React from 'react';
import { BrickWall, PaintRoller, ArrowRight } from 'lucide-react';
import { BUSINESS_INFO } from '../../data/business';
import galleryBrickwork from '../../assets/images/gallery/gallery-2-repointing.jpg';
import { scrollToSection } from '../../utils/scroll';
import { useReveal } from '../../hooks/useReveal';
import { RatingStars } from '../common/RatingStars';
import './About.css';

export const About: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="about" className="about-split-section">
      <div ref={ref} className={`about-split-grid reveal ${isVisible ? 'is-visible' : ''}`}>
        {/* Left & Middle: Two Diagonal-Cut Trade Photos */}
        <div className="about-split-media">
          <figure className="about-diag about-diag--first">
            <img
              src={galleryBrickwork}
              alt="Close-up of traditional London brickwork and mortar joints"
              loading="lazy"
              decoding="async"
              className="about-diag__img"
              style={{ objectPosition: 'center center' }}
            />
            <figcaption className="about-diag__badge">
              <span className="about-diag__icon">
                <BrickWall size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="about-diag__badge-text">
                <strong>Bricklaying</strong>
                <span>and Repointing</span>
              </span>
            </figcaption>
          </figure>

          <figure className="about-diag about-diag--second">
            <img
              src="/images/hero/Hero%20image%203.webp"
              alt="Craftsman plastering and painting a period reception room"
              loading="lazy"
              decoding="async"
              className="about-diag__img"
              style={{ objectPosition: '68% 52%' }}
            />
            <figcaption className="about-diag__badge">
              <span className="about-diag__icon">
                <PaintRoller size={20} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="about-diag__badge-text">
                <strong>Plastering</strong>
                <span>and Painting</span>
              </span>
            </figcaption>
          </figure>
        </div>

        {/* Right: Putty Editorial Text Panel */}
        <div className="about-split-content">
          <div className="about-split-inner">
            <div className="about-split-eyebrow-row">
              <span className="about-split-eyebrow-line" aria-hidden="true" />
              <span className="about-split-eyebrow">Established {BUSINESS_INFO.established}</span>
            </div>

            <h2 className="about-split-heading">
              Experienced hands.
              <br />
              Personal oversight.
            </h2>

            <div className="about-split-rule" aria-hidden="true" />

            <div className="about-split-copy">
              <p>
                Adrian Noonan Ltd is a Kentish Town building and refurbishment contractor
                specialising in Victorian terraces, brickwork restoration and fine interior
                finishes across North London.
              </p>
              <p>
                From lime mortar repointing and exterior repairs to plastering, painting and
                carpentry, every project is overseen personally on site by Adrian with a small,
                experienced team.
              </p>
            </div>

            <div className="about-split-attribution">
              <div className="about-split-name">ADRIAN NOONAN</div>
              <div className="about-split-role">Director &amp; Lead Builder &middot; Reg. {BUSINESS_INFO.companyNumber}</div>
            </div>

            <div className="about-split-proof" role="list" aria-label="Verified company proof">
              <div className="about-split-proof-item about-split-proof-item--rating" role="listitem">
                <span className="about-split-score">{BUSINESS_INFO.trust.rating}</span>
                <div className="about-split-rating-meta">
                  <RatingStars rating={4.8} size={13} color="#8A3324" />
                  <span>{BUSINESS_INFO.trust.reviewCount} reviews</span>
                  <small>{BUSINESS_INFO.trust.endorsement}</small>
                </div>
              </div>

              <div className="about-split-proof-item" role="listitem">
                <span className="about-split-proof-title">Since {BUSINESS_INFO.established}</span>
                <span className="about-split-proof-desc">
                  Established North London building contractor
                </span>
              </div>

              <div className="about-split-proof-item" role="listitem">
                <span className="about-split-proof-title">Kentish Town</span>
                <span className="about-split-proof-desc">
                  Based in NW5, serving nearby North London
                </span>
              </div>
            </div>

            <div className="about-split-footer">
              <a
                href="#work"
                className="about-split-link"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('#work');
                }}
              >
                <span>About our work</span>
                <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
