import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react';
import { SERVICE_GROUPS, SERVICES_LIST } from '../../data/services';
import { useReveal } from '../../hooks/useReveal';
import { scrollToSection } from '../../utils/scroll';
import { Container } from '../common/Container';
import { SectionHeading } from '../common/SectionHeading';
import { ImageFrame } from '../common/ImageFrame';
import './Services.css';

export const Services: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activePanel, setActivePanel] = useState<number>(0);
  const { ref, isVisible } = useReveal();

  const toggleGroup = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="services" className="section services-section">
      <Container>
        <SectionHeading
          eyebrow="Our Services"
          title="Building, repair and refurbishment services."
          subtitle="Structured around three core disciplines for North London homes, supported by skilled individual trades."
        />

        <div ref={ref} className={`service-groups reveal ${isVisible ? 'is-visible' : ''}`}>
          {SERVICE_GROUPS.map((group) => {
            const isExpanded = Boolean(expandedIds[group.id]);
            return (
              <article key={group.id} className="service-group card">
                <div className="service-group__media">
                  <ImageFrame
                    src={group.image.src}
                    alt={group.image.alt}
                    objectPosition={group.image.objectPosition}
                    aspectRatio="16 / 10"
                    className="service-group__image"
                  />
                </div>

                <div className="service-group__body">
                  <span className="service-group__eyebrow">{group.eyebrow}</span>
                  <h3 className="service-group__title">{group.title}</h3>
                  <p className="service-group__desc">{group.description}</p>

                  <ul className="service-group__list">
                    {group.items.map((item) => (
                      <li key={item} className="service-group__list-item">
                        <Check size={14} strokeWidth={1.75} aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {isExpanded && (
                    <div className="service-group__expanded">
                      <p>{group.moreDetail}</p>
                      <a
                        href="#contact"
                        className="service-group__quote-link"
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToSection('#contact');
                        }}
                      >
                        Request a quote &rarr;
                      </a>
                    </div>
                  )}

                  <div className="service-group__footer">
                    <button
                      type="button"
                      className="service-group__learn-more"
                      onClick={() => toggleGroup(group.id)}
                      aria-expanded={isExpanded}
                    >
                      <span>{isExpanded ? 'Show Less' : 'Learn More'}</span>
                      {isExpanded ? (
                        <ChevronUp size={15} strokeWidth={1.6} aria-hidden="true" />
                      ) : (
                        <ChevronDown size={15} strokeWidth={1.6} aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Crafted Across Every Trade: Expanding Vertical Image Panels */}
        <div className="trade-panels-section">
          <div className="trade-panels__header">
            <span className="trade-panels__eyebrow">Individual Trades &amp; Disciplines</span>
            <h3 className="trade-panels__heading">Crafted across every trade.</h3>
            <p className="trade-panels__intro">
              Six core building trades delivered with consistent standards across North London homes.
            </p>
          </div>

          <div
            className="trade-panels"
            role="region"
            aria-label="Individual trades showcase"
          >
            {SERVICES_LIST.map((service, index) => {
              const isActive = index === activePanel;
              return (
                <div
                  key={service.id}
                  className={`trade-panel ${isActive ? 'is-active' : ''}`}
                  onMouseEnter={() => setActivePanel(index)}
                  onFocus={() => setActivePanel(index)}
                >
                  <img
                    src={service.image.src}
                    alt={service.image.alt}
                    loading="lazy"
                    decoding="async"
                    className="trade-panel__img"
                    style={{ objectPosition: service.image.objectPosition || 'center center' }}
                  />
                  <div className="trade-panel__scrim" aria-hidden="true" />

                  {/* Mobile / Closed trigger button */}
                  <button
                    type="button"
                    className="trade-panel__trigger"
                    onClick={() => setActivePanel(index)}
                    aria-expanded={isActive}
                    aria-label={`${service.number} ${service.title}`}
                  />

                  {/* Closed desktop vertical label */}
                  <div className="trade-panel__closed-label" aria-hidden={isActive}>
                    <span className="trade-panel__closed-title">{service.title}</span>
                    <span className="trade-panel__closed-num">{service.number}</span>
                  </div>

                  {/* Mobile slim bar header */}
                  <div className="trade-panel__mobile-bar">
                    <span className="trade-panel__mobile-num">{service.number}</span>
                    <span className="trade-panel__mobile-title">{service.title}</span>
                    <ChevronDown
                      size={16}
                      strokeWidth={1.6}
                      className={`trade-panel__mobile-chevron ${isActive ? 'is-open' : ''}`}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Expanded panel content */}
                  <div className="trade-panel__content" aria-hidden={!isActive}>
                    <span className="trade-panel__num">{service.number}</span>
                    <h4 className="trade-panel__title">{service.title}</h4>
                    <p className="trade-panel__desc">{service.shortDescription}</p>

                    <ul className="trade-panel__tags">
                      {service.includedWork.map((work) => (
                        <li key={work}>{work}</li>
                      ))}
                    </ul>

                    <a
                      href="#contact"
                      className="trade-panel__link"
                      tabIndex={isActive ? 0 : -1}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection('#contact');
                      }}
                    >
                      <span>View Service</span>
                      <ArrowRight size={15} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
