import React from 'react';
import { Info } from 'lucide-react';
import { WORK_GALLERY_ITEMS, WORK_GALLERY_DISCLAIMER } from '../../data/gallery';
import { useReveal } from '../../hooks/useReveal';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import './WorkGallery.css';

export const WorkGallery: React.FC = () => {
  const { ref, isVisible } = useReveal();

  return (
    <section id="work" className="section work-gallery">
      <Container>
        <div className="work-gallery__top">
          <SectionHeading
            eyebrow="Types of Work"
            title="Craftsmanship across every detail."
            subtitle="Examples of the types of building, masonry, roofing and interior work we undertake across North London."
          />
        </div>

        <div ref={ref} className={`gallery-grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {WORK_GALLERY_ITEMS.map((item) => (
            <figure
              key={item.id}
              className={`gallery-item card gallery-item--${item.layout}`}
            >
              <img
                src={item.image.src}
                alt={item.image.alt}
                loading="lazy"
                decoding="async"
                className="gallery-item__img"
                style={{ objectPosition: item.image.objectPosition || 'center center' }}
              />
              <figcaption className="gallery-item__overlay">
                <span className="gallery-item__category">{item.category}</span>
                <h3 className="gallery-item__title">{item.title}</h3>
                <p className="gallery-item__desc">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="work-gallery__disclaimer" role="note">
          <Info size={16} strokeWidth={1.75} aria-hidden="true" />
          <p>{WORK_GALLERY_DISCLAIMER}</p>
        </div>
      </Container>
    </section>
  );
};
