import React, { useState } from 'react';
import { ArrowLeft, Info } from 'lucide-react';
import {
  HOUSE_PROJECTS,
  PROJECTS_DISCLAIMER,
  type ProjectPartId,
} from '../data/projects';
import { HeroSlider } from '../components/sections/HeroSlider';
import { TrustStrip } from '../components/sections/TrustStrip';
import { ProjectsShowcase } from '../components/sections/ProjectsShowcase';
import { ContactSection } from '../components/sections/ContactSection';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import './ProjectsPage.css';

interface ProjectsPageProps {
  initialProjectId?: ProjectPartId;
  onBackHome: () => void;
}

export const ProjectsPage: React.FC<ProjectsPageProps> = ({
  initialProjectId = 'full-refurbishment',
  onBackHome,
}) => {
  const [selectedId, setSelectedId] = useState<ProjectPartId>(initialProjectId);
  const [filterId, setFilterId] = useState<'all' | ProjectPartId>('all');

  const visibleProjects =
    filterId === 'all'
      ? HOUSE_PROJECTS
      : HOUSE_PROJECTS.filter((p) => p.id === filterId);

  const activeProject =
    HOUSE_PROJECTS.find((p) => p.id === selectedId) ?? HOUSE_PROJECTS[0];

  return (
    <div className="projects-page">
      {/* Full-width Hero Image Slider (Zero Text) */}
      <HeroSlider />

      {/* Trust Strip directly under hero */}
      <TrustStrip />

      {/* Editorial Page Header */}
      <section className="section projects-page-intro">
        <Container>
          <div className="projects-page-intro__top">
            <button
              type="button"
              className="projects-back-link"
              onClick={onBackHome}
            >
              <ArrowLeft size={15} strokeWidth={1.6} aria-hidden="true" />
              <span>Back to Homepage</span>
            </button>
          </div>

          <SectionHeading
            eyebrow="Portfolio & Scope Examples"
            title="Refurbishment, brickwork and extensions across North London."
            subtitle="Explore how Adrian Noonan Ltd approaches Victorian terraces, lime mortar repointing, plastering, roofing and rear extensions."
          />

          <div className="projects-page-disclaimer" role="note">
            <Info size={16} strokeWidth={1.75} aria-hidden="true" />
            <p>{PROJECTS_DISCLAIMER}</p>
          </div>
        </Container>
      </section>

      {/* Interactive House Cutaway Concept */}
      <ProjectsShowcase
        mode="page"
        selectedId={selectedId}
        onSelectProject={(id) => {
          setSelectedId(id);
          setFilterId(id);
        }}
      />

      {/* Filter + Sticky Detail + Before / During / After Showcase */}
      <section className="section projects-portfolio">
        <Container>
          <div className="projects-filter-bar" role="tablist" aria-label="Filter projects by work type">
            <button
              type="button"
              role="tab"
              aria-selected={filterId === 'all'}
              className={`projects-filter-btn ${filterId === 'all' ? 'is-active' : ''}`}
              onClick={() => setFilterId('all')}
            >
              All Work Types
            </button>
            {HOUSE_PROJECTS.map((proj) => (
              <button
                key={proj.id}
                type="button"
                role="tab"
                aria-selected={filterId === proj.id}
                className={`projects-filter-btn ${filterId === proj.id ? 'is-active' : ''}`}
                onClick={() => {
                  setFilterId(proj.id);
                  setSelectedId(proj.id);
                }}
              >
                {proj.label}
              </button>
            ))}
          </div>

          <div className="portfolio-layout">
            {/* Left Sticky Summary Panel */}
            <aside className="portfolio-sticky-col">
              <div className="portfolio-sticky-panel">
                <span className="portfolio-sticky-eyebrow">Selected Scope</span>
                <h3 className="portfolio-sticky-title">{activeProject.title}</h3>
                <span className="portfolio-sticky-area">{activeProject.area}</span>
                <p className="portfolio-sticky-desc">{activeProject.workDone}</p>

                <div className="portfolio-sticky-services">
                  <span className="portfolio-sticky-label">Trades Involved</span>
                  <ul className="portfolio-sticky-tags">
                    {activeProject.servicesUsed.map((svc) => (
                      <li key={svc}>{svc}</li>
                    ))}
                  </ul>
                </div>

                <p className="portfolio-sticky-note">
                  Representative example — replace with verified company project photography prior to launch.
                </p>
              </div>
            </aside>

            {/* Right: Before / During / After Showcases */}
            <div className="portfolio-cases">
              {visibleProjects.map((project) => (
                <article
                  key={project.id}
                  id={`project-detail-${project.id}`}
                  className="portfolio-case"
                  onMouseEnter={() => setSelectedId(project.id)}
                >
                  <div className="portfolio-case__header">
                    <span className="portfolio-case__label">{project.label}</span>
                    <h3 className="portfolio-case__title">{project.title}</h3>
                    <p className="portfolio-case__meta">{project.area}</p>
                  </div>

                  <div className="portfolio-case__stages">
                    {project.stages.map((stage) => (
                      <figure key={stage.stage} className="portfolio-stage">
                        <div className="portfolio-stage__media">
                          <img
                            src={stage.src}
                            alt={stage.alt}
                            loading="lazy"
                            decoding="async"
                          />
                          <span className="portfolio-stage__badge">{stage.stage}</span>
                        </div>
                        <figcaption className="portfolio-stage__caption">
                          {stage.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Quote Form at End */}
      <ContactSection />
    </div>
  );
};
